import { Hono } from 'hono'
import {
  postApiApiKeyHandler,
  getApiApiKeyKeyIdHandler,
  putApiApiKeyKeyIdHandler,
  postApiApiKeyKeyIdHandler,
  deleteApiApiKeyKeyIdHandler,
  patchApiApiKeyKeyIdHandler,
  getApiApplicationHandler,
  postApiApplicationHandler,
  postApiApplicationSearchHandler,
  getApiApplicationApplicationIdHandler,
  putApiApplicationApplicationIdHandler,
  postApiApplicationApplicationIdHandler,
  deleteApiApplicationApplicationIdHandler,
  patchApiApplicationApplicationIdHandler,
  getApiApplicationApplicationIdOauthConfigurationHandler,
  postApiApplicationApplicationIdRoleHandler,
  putApiApplicationApplicationIdRoleRoleIdHandler,
  postApiApplicationApplicationIdRoleRoleIdHandler,
  deleteApiApplicationApplicationIdRoleRoleIdHandler,
  patchApiApplicationApplicationIdRoleRoleIdHandler,
  postApiApplicationApplicationIdScopeHandler,
  getApiApplicationApplicationIdScopeScopeIdHandler,
  putApiApplicationApplicationIdScopeScopeIdHandler,
  postApiApplicationApplicationIdScopeScopeIdHandler,
  deleteApiApplicationApplicationIdScopeScopeIdHandler,
  patchApiApplicationApplicationIdScopeScopeIdHandler,
  getApiCimdDomainHandler,
  postApiCimdDomainHandler,
  postApiCimdDomainSearchHandler,
  getApiCimdDomainDomainIdHandler,
  putApiCimdDomainDomainIdHandler,
  postApiCimdDomainDomainIdHandler,
  deleteApiCimdDomainDomainIdHandler,
  patchApiCimdDomainDomainIdHandler,
  postApiCimdDomainDomainIdScopeHandler,
  getApiCimdDomainDomainIdScopeScopeIdHandler,
  putApiCimdDomainDomainIdScopeScopeIdHandler,
  postApiCimdDomainDomainIdScopeScopeIdHandler,
  deleteApiCimdDomainDomainIdScopeScopeIdHandler,
  patchApiCimdDomainDomainIdScopeScopeIdHandler,
  postApiCimdRegistrationSearchHandler,
  getApiCimdRegistrationRegistrationIdHandler,
  deleteApiCimdRegistrationRegistrationIdHandler,
  getApiConnectorHandler,
  postApiConnectorHandler,
  getApiConnectorConnectorIdHandler,
  putApiConnectorConnectorIdHandler,
  postApiConnectorConnectorIdHandler,
  deleteApiConnectorConnectorIdHandler,
  patchApiConnectorConnectorIdHandler,
  getApiConsentHandler,
  postApiConsentHandler,
  getApiConsentSearchHandler,
  postApiConsentSearchHandler,
  getApiConsentConsentIdHandler,
  putApiConsentConsentIdHandler,
  postApiConsentConsentIdHandler,
  deleteApiConsentConsentIdHandler,
  patchApiConsentConsentIdHandler,
  postApiEmailSendEmailTemplateIdHandler,
  getApiEmailTemplateHandler,
  postApiEmailTemplateHandler,
  postApiEmailTemplatePreviewHandler,
  postApiEmailTemplateSearchHandler,
  getApiEmailTemplateEmailTemplateIdHandler,
  putApiEmailTemplateEmailTemplateIdHandler,
  postApiEmailTemplateEmailTemplateIdHandler,
  deleteApiEmailTemplateEmailTemplateIdHandler,
  patchApiEmailTemplateEmailTemplateIdHandler,
  postApiEntityHandler,
  getApiEntityGrantSearchHandler,
  postApiEntityGrantSearchHandler,
  getApiEntitySearchHandler,
  putApiEntitySearchHandler,
  postApiEntitySearchHandler,
  getApiEntityTypeHandler,
  postApiEntityTypeHandler,
  getApiEntityTypeSearchHandler,
  postApiEntityTypeSearchHandler,
  getApiEntityTypeEntityTypeIdHandler,
  putApiEntityTypeEntityTypeIdHandler,
  postApiEntityTypeEntityTypeIdHandler,
  deleteApiEntityTypeEntityTypeIdHandler,
  patchApiEntityTypeEntityTypeIdHandler,
  postApiEntityTypeEntityTypeIdPermissionHandler,
  putApiEntityTypeEntityTypeIdPermissionPermissionIdHandler,
  postApiEntityTypeEntityTypeIdPermissionPermissionIdHandler,
  deleteApiEntityTypeEntityTypeIdPermissionPermissionIdHandler,
  patchApiEntityTypeEntityTypeIdPermissionPermissionIdHandler,
  getApiEntityEntityIdHandler,
  putApiEntityEntityIdHandler,
  postApiEntityEntityIdHandler,
  deleteApiEntityEntityIdHandler,
  patchApiEntityEntityIdHandler,
  getApiEntityEntityIdGrantHandler,
  postApiEntityEntityIdGrantHandler,
  deleteApiEntityEntityIdGrantHandler,
  getApiFormHandler,
  postApiFormHandler,
  getApiFormFieldHandler,
  postApiFormFieldHandler,
  getApiFormFieldFieldIdHandler,
  putApiFormFieldFieldIdHandler,
  postApiFormFieldFieldIdHandler,
  deleteApiFormFieldFieldIdHandler,
  patchApiFormFieldFieldIdHandler,
  getApiFormFormIdHandler,
  putApiFormFormIdHandler,
  postApiFormFormIdHandler,
  deleteApiFormFormIdHandler,
  patchApiFormFormIdHandler,
  getApiGroupHandler,
  postApiGroupHandler,
  putApiGroupMemberHandler,
  postApiGroupMemberHandler,
  deleteApiGroupMemberHandler,
  postApiGroupMemberSearchHandler,
  postApiGroupSearchHandler,
  getApiGroupGroupIdHandler,
  putApiGroupGroupIdHandler,
  postApiGroupGroupIdHandler,
  deleteApiGroupGroupIdHandler,
  patchApiGroupGroupIdHandler,
  getApiHealthHandler,
  getApiIdentityProviderHandler,
  postApiIdentityProviderHandler,
  getApiIdentityProviderLinkHandler,
  postApiIdentityProviderLinkHandler,
  deleteApiIdentityProviderLinkHandler,
  getApiIdentityProviderLinkPendingPendingLinkIdHandler,
  postApiIdentityProviderLoginHandler,
  getApiIdentityProviderLookupHandler,
  getApiIdentityProviderSearchHandler,
  postApiIdentityProviderSearchHandler,
  postApiIdentityProviderStartHandler,
  getApiIdentityProviderTestHandler,
  postApiIdentityProviderTestHandler,
  getApiIdentityProviderIdentityProviderIdHandler,
  putApiIdentityProviderIdentityProviderIdHandler,
  postApiIdentityProviderIdentityProviderIdHandler,
  deleteApiIdentityProviderIdentityProviderIdHandler,
  patchApiIdentityProviderIdentityProviderIdHandler,
  postApiIdentityVerifyHandler,
  postApiIdentityVerifyCompleteHandler,
  postApiIdentityVerifySendHandler,
  postApiIdentityVerifyStartHandler,
  getApiIntegrationHandler,
  putApiIntegrationHandler,
  patchApiIntegrationHandler,
  postApiIpAclHandler,
  getApiIpAclSearchHandler,
  postApiIpAclSearchHandler,
  putApiIpAclAccessControlListIdHandler,
  postApiIpAclAccessControlListIdHandler,
  patchApiIpAclAccessControlListIdHandler,
  getApiIpAclIpAccessControlListIdHandler,
  deleteApiIpAclIpAccessControlListIdHandler,
  getApiJwtIssueHandler,
  getApiJwtPublicKeyHandler,
  postApiJwtReconcileHandler,
  getApiJwtRefreshHandler,
  postApiJwtRefreshHandler,
  deleteApiJwtRefreshHandler,
  getApiJwtRefreshTokenIdHandler,
  deleteApiJwtRefreshTokenIdHandler,
  getApiJwtValidateHandler,
  postApiJwtVendHandler,
  getApiKeyHandler,
  postApiKeyGenerateHandler,
  postApiKeyGenerateKeyIdHandler,
  postApiKeyImportHandler,
  postApiKeyImportKeyIdHandler,
  getApiKeySearchHandler,
  postApiKeySearchHandler,
  getApiKeyKeyIdHandler,
  putApiKeyKeyIdHandler,
  deleteApiKeyKeyIdHandler,
  getApiLambdaHandler,
  postApiLambdaHandler,
  postApiLambdaSearchHandler,
  getApiLambdaLambdaIdHandler,
  putApiLambdaLambdaIdHandler,
  postApiLambdaLambdaIdHandler,
  deleteApiLambdaLambdaIdHandler,
  patchApiLambdaLambdaIdHandler,
  putApiLoginHandler,
  postApiLoginHandler,
  putApiLoginUserIdApplicationIdHandler,
  postApiLogoutHandler,
  getApiMessageTemplateHandler,
  postApiMessageTemplateHandler,
  postApiMessageTemplatePreviewHandler,
  getApiMessageTemplateMessageTemplateIdHandler,
  putApiMessageTemplateMessageTemplateIdHandler,
  postApiMessageTemplateMessageTemplateIdHandler,
  deleteApiMessageTemplateMessageTemplateIdHandler,
  patchApiMessageTemplateMessageTemplateIdHandler,
  getApiMessengerHandler,
  postApiMessengerHandler,
  getApiMessengerMessengerIdHandler,
  putApiMessengerMessengerIdHandler,
  postApiMessengerMessengerIdHandler,
  deleteApiMessengerMessengerIdHandler,
  patchApiMessengerMessengerIdHandler,
  postApiPasswordlessLoginHandler,
  postApiPasswordlessSendHandler,
  postApiPasswordlessStartHandler,
  getApiReactorHandler,
  putApiReactorHandler,
  postApiReactorHandler,
  deleteApiReactorHandler,
  getApiReactorMetricsHandler,
  getApiReportDailyActiveUserHandler,
  getApiReportLoginHandler,
  getApiReportMonthlyActiveUserHandler,
  getApiReportRegistrationHandler,
  getApiReportTotalsHandler,
  getApiStatusHandler,
  getApiSystemConfigurationHandler,
  putApiSystemConfigurationHandler,
  patchApiSystemConfigurationHandler,
  postApiSystemAuditLogHandler,
  postApiSystemAuditLogSearchHandler,
  getApiSystemAuditLogAuditLogIdHandler,
  postApiSystemEventLogSearchHandler,
  getApiSystemEventLogEventLogIdHandler,
  postApiSystemLoginRecordSearchHandler,
  getApiSystemReindexHandler,
  postApiSystemReindexHandler,
  getApiSystemVersionHandler,
  getApiSystemWebhookAttemptLogWebhookAttemptLogIdHandler,
  postApiSystemWebhookEventLogSearchHandler,
  getApiSystemWebhookEventLogWebhookEventLogIdHandler,
  getApiTenantHandler,
  postApiTenantHandler,
  getApiTenantManagerHandler,
  putApiTenantManagerHandler,
  patchApiTenantManagerHandler,
  putApiTenantManagerIdentityProviderTypeHandler,
  postApiTenantManagerIdentityProviderTypeHandler,
  deleteApiTenantManagerIdentityProviderTypeHandler,
  patchApiTenantManagerIdentityProviderTypeHandler,
  getApiTenantPasswordValidationRulesHandler,
  getApiTenantPasswordValidationRulesTenantIdHandler,
  postApiTenantSearchHandler,
  getApiTenantTenantIdHandler,
  putApiTenantTenantIdHandler,
  postApiTenantTenantIdHandler,
  deleteApiTenantTenantIdHandler,
  patchApiTenantTenantIdHandler,
  getApiThemeHandler,
  postApiThemeHandler,
  postApiThemeSearchHandler,
  getApiThemeThemeIdHandler,
  putApiThemeThemeIdHandler,
  postApiThemeThemeIdHandler,
  deleteApiThemeThemeIdHandler,
  patchApiThemeThemeIdHandler,
  postApiTwoFactorLoginHandler,
  getApiTwoFactorSecretHandler,
  postApiTwoFactorSendHandler,
  postApiTwoFactorSendTwoFactorIdHandler,
  postApiTwoFactorStartHandler,
  postApiTwoFactorStatusHandler,
  getApiTwoFactorStatusTwoFactorTrustIdHandler,
  getApiUserHandler,
  postApiUserHandler,
  getApiUserActionHandler,
  postApiUserActionHandler,
  getApiUserActionReasonHandler,
  postApiUserActionReasonHandler,
  getApiUserActionReasonUserActionReasonIdHandler,
  putApiUserActionReasonUserActionReasonIdHandler,
  postApiUserActionReasonUserActionReasonIdHandler,
  deleteApiUserActionReasonUserActionReasonIdHandler,
  patchApiUserActionReasonUserActionReasonIdHandler,
  getApiUserActionUserActionIdHandler,
  putApiUserActionUserActionIdHandler,
  postApiUserActionUserActionIdHandler,
  deleteApiUserActionUserActionIdHandler,
  patchApiUserActionUserActionIdHandler,
  getApiUserActionHandler2,
  postApiUserActionHandler2,
  getApiUserActionActionIdHandler,
  putApiUserActionActionIdHandler,
  deleteApiUserActionActionIdHandler,
  deleteApiUserBulkHandler,
  getApiUserChangePasswordHandler,
  postApiUserChangePasswordHandler,
  getApiUserChangePasswordChangePasswordIdHandler,
  postApiUserChangePasswordChangePasswordIdHandler,
  postApiUserCommentHandler,
  postApiUserCommentSearchHandler,
  getApiUserCommentUserIdHandler,
  getApiUserConsentHandler,
  postApiUserConsentHandler,
  getApiUserConsentUserConsentIdHandler,
  putApiUserConsentUserConsentIdHandler,
  postApiUserConsentUserConsentIdHandler,
  deleteApiUserConsentUserConsentIdHandler,
  patchApiUserConsentUserConsentIdHandler,
  getApiUserFamilyHandler,
  postApiUserFamilyHandler,
  getApiUserFamilyPendingHandler,
  postApiUserFamilyRequestHandler,
  getApiUserFamilyFamilyIdHandler,
  putApiUserFamilyFamilyIdHandler,
  postApiUserFamilyFamilyIdHandler,
  deleteApiUserFamilyFamilyIdUserIdHandler,
  postApiUserForgotPasswordHandler,
  postApiUserImportHandler,
  getApiUserRecentLoginHandler,
  postApiUserRefreshTokenImportHandler,
  postApiUserRegistrationHandler,
  putApiUserRegistrationUserIdHandler,
  postApiUserRegistrationUserIdHandler,
  patchApiUserRegistrationUserIdHandler,
  getApiUserRegistrationUserIdApplicationIdHandler,
  deleteApiUserRegistrationUserIdApplicationIdHandler,
  getApiUserSearchHandler,
  putApiUserSearchHandler,
  postApiUserSearchHandler,
  getApiUserTwoFactorRecoveryCodeUserIdHandler,
  postApiUserTwoFactorRecoveryCodeUserIdHandler,
  putApiUserTwoFactorUserIdHandler,
  postApiUserTwoFactorUserIdHandler,
  deleteApiUserTwoFactorUserIdHandler,
  putApiUserVerifyEmailHandler,
  postApiUserVerifyEmailHandler,
  putApiUserVerifyRegistrationHandler,
  postApiUserVerifyRegistrationHandler,
  getApiUserUserIdHandler,
  putApiUserUserIdHandler,
  postApiUserUserIdHandler,
  deleteApiUserUserIdHandler,
  patchApiUserUserIdHandler,
  getApiWebauthnHandler,
  deleteApiWebauthnHandler,
  postApiWebauthnAssertHandler,
  postApiWebauthnImportHandler,
  postApiWebauthnLoginHandler,
  postApiWebauthnRegisterCompleteHandler,
  postApiWebauthnRegisterStartHandler,
  postApiWebauthnStartHandler,
  getApiWebauthnIdHandler,
  deleteApiWebauthnIdHandler,
  getApiWebhookHandler,
  postApiWebhookHandler,
  getApiWebhookSearchHandler,
  postApiWebhookSearchHandler,
  getApiWebhookWebhookIdHandler,
  putApiWebhookWebhookIdHandler,
  postApiWebhookWebhookIdHandler,
  deleteApiWebhookWebhookIdHandler,
  patchApiWebhookWebhookIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/api-key',
    postApiApiKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/api-key/:keyId',
    getApiApiKeyKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/api-key/:keyId',
    putApiApiKeyKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/api-key/:keyId',
    postApiApiKeyKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/api-key/:keyId',
    deleteApiApiKeyKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/api-key/:keyId',
    patchApiApiKeyKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/application',
    getApiApplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/application',
    postApiApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/application/search',
    postApiApplicationSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/application/:applicationId',
    getApiApplicationApplicationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/application/:applicationId',
    putApiApplicationApplicationIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/application/:applicationId',
    postApiApplicationApplicationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/application/:applicationId',
    deleteApiApplicationApplicationIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/application/:applicationId',
    patchApiApplicationApplicationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/application/:applicationId/oauth-configuration',
    getApiApplicationApplicationIdOauthConfigurationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/application/:applicationId/role',
    postApiApplicationApplicationIdRoleHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/application/:applicationId/role/:roleId',
    putApiApplicationApplicationIdRoleRoleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/application/:applicationId/role/:roleId',
    postApiApplicationApplicationIdRoleRoleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/application/:applicationId/role/:roleId',
    deleteApiApplicationApplicationIdRoleRoleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/application/:applicationId/role/:roleId',
    patchApiApplicationApplicationIdRoleRoleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/application/:applicationId/scope',
    postApiApplicationApplicationIdScopeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/application/:applicationId/scope/:scopeId',
    getApiApplicationApplicationIdScopeScopeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/application/:applicationId/scope/:scopeId',
    putApiApplicationApplicationIdScopeScopeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/application/:applicationId/scope/:scopeId',
    postApiApplicationApplicationIdScopeScopeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/application/:applicationId/scope/:scopeId',
    deleteApiApplicationApplicationIdScopeScopeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/application/:applicationId/scope/:scopeId',
    patchApiApplicationApplicationIdScopeScopeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cimd/domain',
    getApiCimdDomainHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cimd/domain',
    postApiCimdDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cimd/domain/search',
    postApiCimdDomainSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cimd/domain/:domainId',
    getApiCimdDomainDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cimd/domain/:domainId',
    putApiCimdDomainDomainIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cimd/domain/:domainId',
    postApiCimdDomainDomainIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cimd/domain/:domainId',
    deleteApiCimdDomainDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/cimd/domain/:domainId',
    patchApiCimdDomainDomainIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cimd/domain/:domainId/scope',
    postApiCimdDomainDomainIdScopeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    getApiCimdDomainDomainIdScopeScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    putApiCimdDomainDomainIdScopeScopeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    postApiCimdDomainDomainIdScopeScopeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    deleteApiCimdDomainDomainIdScopeScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    patchApiCimdDomainDomainIdScopeScopeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cimd/registration/search',
    postApiCimdRegistrationSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cimd/registration/:registrationId',
    getApiCimdRegistrationRegistrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cimd/registration/:registrationId',
    deleteApiCimdRegistrationRegistrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/connector',
    getApiConnectorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/connector',
    postApiConnectorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/connector/:connectorId',
    getApiConnectorConnectorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/connector/:connectorId',
    putApiConnectorConnectorIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/connector/:connectorId',
    postApiConnectorConnectorIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/connector/:connectorId',
    deleteApiConnectorConnectorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/connector/:connectorId',
    patchApiConnectorConnectorIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/consent',
    getApiConsentHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/consent',
    postApiConsentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/consent/search',
    getApiConsentSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/consent/search',
    postApiConsentSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/consent/:consentId',
    getApiConsentConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/consent/:consentId',
    putApiConsentConsentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/consent/:consentId',
    postApiConsentConsentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/consent/:consentId',
    deleteApiConsentConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/consent/:consentId',
    patchApiConsentConsentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/email/send/:emailTemplateId',
    postApiEmailSendEmailTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/email/template',
    getApiEmailTemplateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/email/template',
    postApiEmailTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/email/template/preview',
    postApiEmailTemplatePreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/email/template/search',
    postApiEmailTemplateSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/email/template/:emailTemplateId',
    getApiEmailTemplateEmailTemplateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/email/template/:emailTemplateId',
    putApiEmailTemplateEmailTemplateIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/email/template/:emailTemplateId',
    postApiEmailTemplateEmailTemplateIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/email/template/:emailTemplateId',
    deleteApiEmailTemplateEmailTemplateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/email/template/:emailTemplateId',
    patchApiEmailTemplateEmailTemplateIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/entity',
    postApiEntityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/entity/grant/search',
    getApiEntityGrantSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/entity/grant/search',
    postApiEntityGrantSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/entity/search',
    getApiEntitySearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/entity/search',
    putApiEntitySearchHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/entity/search',
    postApiEntitySearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/entity/type',
    getApiEntityTypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/entity/type',
    postApiEntityTypeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/entity/type/search',
    getApiEntityTypeSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/entity/type/search',
    postApiEntityTypeSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/entity/type/:entityTypeId',
    getApiEntityTypeEntityTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/entity/type/:entityTypeId',
    putApiEntityTypeEntityTypeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/entity/type/:entityTypeId',
    postApiEntityTypeEntityTypeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/entity/type/:entityTypeId',
    deleteApiEntityTypeEntityTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/entity/type/:entityTypeId',
    patchApiEntityTypeEntityTypeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/entity/type/:entityTypeId/permission',
    postApiEntityTypeEntityTypeIdPermissionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    putApiEntityTypeEntityTypeIdPermissionPermissionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    postApiEntityTypeEntityTypeIdPermissionPermissionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    deleteApiEntityTypeEntityTypeIdPermissionPermissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    patchApiEntityTypeEntityTypeIdPermissionPermissionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/entity/:entityId',
    getApiEntityEntityIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/entity/:entityId',
    putApiEntityEntityIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/entity/:entityId',
    postApiEntityEntityIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/entity/:entityId',
    deleteApiEntityEntityIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/entity/:entityId',
    patchApiEntityEntityIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/entity/:entityId/grant',
    getApiEntityEntityIdGrantHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/entity/:entityId/grant',
    postApiEntityEntityIdGrantHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/entity/:entityId/grant',
    deleteApiEntityEntityIdGrantHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/form',
    getApiFormHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/form',
    postApiFormHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/form/field',
    getApiFormFieldHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/form/field',
    postApiFormFieldHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/form/field/:fieldId',
    getApiFormFieldFieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/form/field/:fieldId',
    putApiFormFieldFieldIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/form/field/:fieldId',
    postApiFormFieldFieldIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/form/field/:fieldId',
    deleteApiFormFieldFieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/form/field/:fieldId',
    patchApiFormFieldFieldIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/form/:formId',
    getApiFormFormIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/form/:formId',
    putApiFormFormIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/form/:formId',
    postApiFormFormIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/form/:formId',
    deleteApiFormFormIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/form/:formId',
    patchApiFormFormIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/group',
    getApiGroupHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/group',
    postApiGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/group/member',
    putApiGroupMemberHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/group/member',
    postApiGroupMemberHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/group/member',
    deleteApiGroupMemberHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/group/member/search',
    postApiGroupMemberSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/group/search',
    postApiGroupSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/group/:groupId',
    getApiGroupGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/group/:groupId',
    putApiGroupGroupIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/group/:groupId',
    postApiGroupGroupIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/group/:groupId',
    deleteApiGroupGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/group/:groupId',
    patchApiGroupGroupIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/health',
    getApiHealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/identity-provider',
    getApiIdentityProviderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/identity-provider',
    postApiIdentityProviderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/identity-provider/link',
    getApiIdentityProviderLinkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/identity-provider/link',
    postApiIdentityProviderLinkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/identity-provider/link',
    deleteApiIdentityProviderLinkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/identity-provider/link/pending/:pendingLinkId',
    getApiIdentityProviderLinkPendingPendingLinkIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/identity-provider/login',
    postApiIdentityProviderLoginHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/identity-provider/lookup',
    getApiIdentityProviderLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/identity-provider/search',
    getApiIdentityProviderSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/identity-provider/search',
    postApiIdentityProviderSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/identity-provider/start',
    postApiIdentityProviderStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/identity-provider/test',
    getApiIdentityProviderTestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/identity-provider/test',
    postApiIdentityProviderTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/identity-provider/:identityProviderId',
    getApiIdentityProviderIdentityProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/identity-provider/:identityProviderId',
    putApiIdentityProviderIdentityProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/identity-provider/:identityProviderId',
    postApiIdentityProviderIdentityProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/identity-provider/:identityProviderId',
    deleteApiIdentityProviderIdentityProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/identity-provider/:identityProviderId',
    patchApiIdentityProviderIdentityProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/identity/verify',
    postApiIdentityVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/identity/verify/complete',
    postApiIdentityVerifyCompleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/identity/verify/send',
    postApiIdentityVerifySendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/identity/verify/start',
    postApiIdentityVerifyStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/integration',
    getApiIntegrationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/integration',
    putApiIntegrationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/integration',
    patchApiIntegrationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ip-acl',
    postApiIpAclHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ip-acl/search',
    getApiIpAclSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ip-acl/search',
    postApiIpAclSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/ip-acl/:accessControlListId',
    putApiIpAclAccessControlListIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ip-acl/:accessControlListId',
    postApiIpAclAccessControlListIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/ip-acl/:accessControlListId',
    patchApiIpAclAccessControlListIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ip-acl/:ipAccessControlListId',
    getApiIpAclIpAccessControlListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/ip-acl/:ipAccessControlListId',
    deleteApiIpAclIpAccessControlListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jwt/issue',
    getApiJwtIssueHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jwt/public-key',
    getApiJwtPublicKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jwt/reconcile',
    postApiJwtReconcileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jwt/refresh',
    getApiJwtRefreshHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jwt/refresh',
    postApiJwtRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/jwt/refresh',
    deleteApiJwtRefreshHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jwt/refresh/:tokenId',
    getApiJwtRefreshTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/jwt/refresh/:tokenId',
    deleteApiJwtRefreshTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jwt/validate',
    getApiJwtValidateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jwt/vend',
    postApiJwtVendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/key',
    getApiKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/key/generate',
    postApiKeyGenerateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/key/generate/:keyId',
    postApiKeyGenerateKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/key/import',
    postApiKeyImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/key/import/:keyId',
    postApiKeyImportKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/key/search',
    getApiKeySearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/key/search',
    postApiKeySearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/key/:keyId',
    getApiKeyKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/key/:keyId',
    putApiKeyKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/key/:keyId',
    deleteApiKeyKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lambda',
    getApiLambdaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/lambda',
    postApiLambdaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/lambda/search',
    postApiLambdaSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lambda/:lambdaId',
    getApiLambdaLambdaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/lambda/:lambdaId',
    putApiLambdaLambdaIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/lambda/:lambdaId',
    postApiLambdaLambdaIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/lambda/:lambdaId',
    deleteApiLambdaLambdaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/lambda/:lambdaId',
    patchApiLambdaLambdaIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/login',
    putApiLoginHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/login',
    postApiLoginHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/login/:userId/:applicationId',
    putApiLoginUserIdApplicationIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/logout',
    postApiLogoutHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/message/template',
    getApiMessageTemplateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/message/template',
    postApiMessageTemplateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/message/template/preview',
    postApiMessageTemplatePreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/message/template/:messageTemplateId',
    getApiMessageTemplateMessageTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/message/template/:messageTemplateId',
    putApiMessageTemplateMessageTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/message/template/:messageTemplateId',
    postApiMessageTemplateMessageTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/message/template/:messageTemplateId',
    deleteApiMessageTemplateMessageTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/message/template/:messageTemplateId',
    patchApiMessageTemplateMessageTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/messenger',
    getApiMessengerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/messenger',
    postApiMessengerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/messenger/:messengerId',
    getApiMessengerMessengerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/messenger/:messengerId',
    putApiMessengerMessengerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/messenger/:messengerId',
    postApiMessengerMessengerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/messenger/:messengerId',
    deleteApiMessengerMessengerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/messenger/:messengerId',
    patchApiMessengerMessengerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/passwordless/login',
    postApiPasswordlessLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/passwordless/send',
    postApiPasswordlessSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/passwordless/start',
    postApiPasswordlessStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/reactor',
    getApiReactorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/reactor',
    putApiReactorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reactor',
    postApiReactorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/reactor',
    deleteApiReactorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/reactor/metrics',
    getApiReactorMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/report/daily-active-user',
    getApiReportDailyActiveUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/report/login',
    getApiReportLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/report/monthly-active-user',
    getApiReportMonthlyActiveUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/report/registration',
    getApiReportRegistrationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/report/totals',
    getApiReportTotalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/status',
    getApiStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system-configuration',
    getApiSystemConfigurationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/system-configuration',
    putApiSystemConfigurationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/system-configuration',
    patchApiSystemConfigurationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/system/audit-log',
    postApiSystemAuditLogHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/system/audit-log/search',
    postApiSystemAuditLogSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system/audit-log/:auditLogId',
    getApiSystemAuditLogAuditLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/system/event-log/search',
    postApiSystemEventLogSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system/event-log/:eventLogId',
    getApiSystemEventLogEventLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/system/login-record/search',
    postApiSystemLoginRecordSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system/reindex',
    getApiSystemReindexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/system/reindex',
    postApiSystemReindexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system/version',
    getApiSystemVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system/webhook-attempt-log/:webhookAttemptLogId',
    getApiSystemWebhookAttemptLogWebhookAttemptLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/system/webhook-event-log/search',
    postApiSystemWebhookEventLogSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system/webhook-event-log/:webhookEventLogId',
    getApiSystemWebhookEventLogWebhookEventLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tenant',
    getApiTenantHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tenant',
    postApiTenantHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tenant-manager',
    getApiTenantManagerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/tenant-manager',
    putApiTenantManagerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/tenant-manager',
    patchApiTenantManagerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/tenant-manager/identity-provider/:type',
    putApiTenantManagerIdentityProviderTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tenant-manager/identity-provider/:type',
    postApiTenantManagerIdentityProviderTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/tenant-manager/identity-provider/:type',
    deleteApiTenantManagerIdentityProviderTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/tenant-manager/identity-provider/:type',
    patchApiTenantManagerIdentityProviderTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tenant/password-validation-rules',
    getApiTenantPasswordValidationRulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tenant/password-validation-rules/:tenantId',
    getApiTenantPasswordValidationRulesTenantIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tenant/search',
    postApiTenantSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tenant/:tenantId',
    getApiTenantTenantIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/tenant/:tenantId',
    putApiTenantTenantIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tenant/:tenantId',
    postApiTenantTenantIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/tenant/:tenantId',
    deleteApiTenantTenantIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/tenant/:tenantId',
    patchApiTenantTenantIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/theme',
    getApiThemeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/theme',
    postApiThemeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/theme/search',
    postApiThemeSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/theme/:themeId',
    getApiThemeThemeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/theme/:themeId',
    putApiThemeThemeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/theme/:themeId',
    postApiThemeThemeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/theme/:themeId',
    deleteApiThemeThemeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/theme/:themeId',
    patchApiThemeThemeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/two-factor/login',
    postApiTwoFactorLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/two-factor/secret',
    getApiTwoFactorSecretHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/two-factor/send',
    postApiTwoFactorSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/two-factor/send/:twoFactorId',
    postApiTwoFactorSendTwoFactorIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/two-factor/start',
    postApiTwoFactorStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/two-factor/status',
    postApiTwoFactorStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/two-factor/status/:twoFactorTrustId',
    getApiTwoFactorStatusTwoFactorTrustIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user',
    getApiUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user',
    postApiUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user-action',
    getApiUserActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user-action',
    postApiUserActionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user-action-reason',
    getApiUserActionReasonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user-action-reason',
    postApiUserActionReasonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user-action-reason/:userActionReasonId',
    getApiUserActionReasonUserActionReasonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/user-action-reason/:userActionReasonId',
    putApiUserActionReasonUserActionReasonIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user-action-reason/:userActionReasonId',
    postApiUserActionReasonUserActionReasonIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/user-action-reason/:userActionReasonId',
    deleteApiUserActionReasonUserActionReasonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/user-action-reason/:userActionReasonId',
    patchApiUserActionReasonUserActionReasonIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user-action/:userActionId',
    getApiUserActionUserActionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/user-action/:userActionId',
    putApiUserActionUserActionIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user-action/:userActionId',
    postApiUserActionUserActionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/user-action/:userActionId',
    deleteApiUserActionUserActionIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/user-action/:userActionId',
    patchApiUserActionUserActionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/action',
    getApiUserActionHandler2(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/action',
    postApiUserActionHandler2(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/action/:actionId',
    getApiUserActionActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/user/action/:actionId',
    putApiUserActionActionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/user/action/:actionId',
    deleteApiUserActionActionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/user/bulk',
    deleteApiUserBulkHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/change-password',
    getApiUserChangePasswordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/change-password',
    postApiUserChangePasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/change-password/:changePasswordId',
    getApiUserChangePasswordChangePasswordIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/change-password/:changePasswordId',
    postApiUserChangePasswordChangePasswordIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/comment',
    postApiUserCommentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/comment/search',
    postApiUserCommentSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/comment/:userId',
    getApiUserCommentUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/consent',
    getApiUserConsentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/consent',
    postApiUserConsentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/consent/:userConsentId',
    getApiUserConsentUserConsentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/user/consent/:userConsentId',
    putApiUserConsentUserConsentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/consent/:userConsentId',
    postApiUserConsentUserConsentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/user/consent/:userConsentId',
    deleteApiUserConsentUserConsentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/user/consent/:userConsentId',
    patchApiUserConsentUserConsentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/family',
    getApiUserFamilyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/family',
    postApiUserFamilyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/family/pending',
    getApiUserFamilyPendingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/family/request',
    postApiUserFamilyRequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/family/:familyId',
    getApiUserFamilyFamilyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/user/family/:familyId',
    putApiUserFamilyFamilyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/family/:familyId',
    postApiUserFamilyFamilyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/user/family/:familyId/:userId',
    deleteApiUserFamilyFamilyIdUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/forgot-password',
    postApiUserForgotPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/import',
    postApiUserImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/recent-login',
    getApiUserRecentLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/refresh-token/import',
    postApiUserRefreshTokenImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/registration',
    postApiUserRegistrationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/user/registration/:userId',
    putApiUserRegistrationUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/registration/:userId',
    postApiUserRegistrationUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/user/registration/:userId',
    patchApiUserRegistrationUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/registration/:userId/:applicationId',
    getApiUserRegistrationUserIdApplicationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/user/registration/:userId/:applicationId',
    deleteApiUserRegistrationUserIdApplicationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/search',
    getApiUserSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/user/search',
    putApiUserSearchHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/search',
    postApiUserSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/two-factor/recovery-code/:userId',
    getApiUserTwoFactorRecoveryCodeUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/two-factor/recovery-code/:userId',
    postApiUserTwoFactorRecoveryCodeUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/user/two-factor/:userId',
    putApiUserTwoFactorUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/two-factor/:userId',
    postApiUserTwoFactorUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/user/two-factor/:userId',
    deleteApiUserTwoFactorUserIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/user/verify-email',
    putApiUserVerifyEmailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/verify-email',
    postApiUserVerifyEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/user/verify-registration',
    putApiUserVerifyRegistrationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/verify-registration',
    postApiUserVerifyRegistrationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/:userId',
    getApiUserUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/user/:userId',
    putApiUserUserIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/:userId',
    postApiUserUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/user/:userId',
    deleteApiUserUserIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/user/:userId',
    patchApiUserUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/webauthn',
    getApiWebauthnHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/webauthn',
    deleteApiWebauthnHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webauthn/assert',
    postApiWebauthnAssertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webauthn/import',
    postApiWebauthnImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webauthn/login',
    postApiWebauthnLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webauthn/register/complete',
    postApiWebauthnRegisterCompleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webauthn/register/start',
    postApiWebauthnRegisterStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webauthn/start',
    postApiWebauthnStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/webauthn/:id',
    getApiWebauthnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/webauthn/:id',
    deleteApiWebauthnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/webhook',
    getApiWebhookHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webhook',
    postApiWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/webhook/search',
    getApiWebhookSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webhook/search',
    postApiWebhookSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/webhook/:webhookId',
    getApiWebhookWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/webhook/:webhookId',
    putApiWebhookWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webhook/:webhookId',
    postApiWebhookWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/webhook/:webhookId',
    deleteApiWebhookWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/webhook/:webhookId',
    patchApiWebhookWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
