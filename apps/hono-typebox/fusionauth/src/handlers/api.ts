import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  APIKeyRequestSchema,
  ActionRequestSchema,
  ApplicationOAuthScopeRequestSchema,
  ApplicationRequestSchema,
  ApplicationSearchRequestSchema,
  AuditLogRequestSchema,
  AuditLogSearchRequestSchema,
  ChangePasswordRequestSchema,
  CimdClientRegistrationSearchRequestSchema,
  CimdDomainOAuthScopeRequestSchema,
  CimdDomainRequestSchema,
  CimdDomainSearchRequestSchema,
  ConnectorRequestSchema,
  ConsentRequestSchema,
  ConsentSearchRequestSchema,
  EmailTemplateRequestSchema,
  EmailTemplateSearchRequestSchema,
  EntityGrantRequestSchema,
  EntityGrantSearchRequestSchema,
  EntityRequestSchema,
  EntitySearchRequestSchema,
  EntityTypeRequestSchema,
  EntityTypeSearchRequestSchema,
  EventLogSearchRequestSchema,
  FamilyEmailRequestSchema,
  FamilyRequestSchema,
  ForgotPasswordRequestSchema,
  FormFieldRequestSchema,
  FormRequestSchema,
  GroupMemberSearchRequestSchema,
  GroupRequestSchema,
  GroupSearchRequestSchema,
  IPAccessControlListRequestSchema,
  IPAccessControlListSearchRequestSchema,
  IdentityProviderConnectionTestRequestSchema,
  IdentityProviderLinkRequestSchema,
  IdentityProviderLoginRequestSchema,
  IdentityProviderRequestSchema,
  IdentityProviderSearchRequestSchema,
  IdentityProviderStartLoginRequestSchema,
  ImportRequestSchema,
  IntegrationRequestSchema,
  JWTVendRequestSchema,
  KeyRequestSchema,
  KeySearchRequestSchema,
  LambdaRequestSchema,
  LambdaSearchRequestSchema,
  LoginPingRequestSchema,
  LoginRecordSearchRequestSchema,
  LoginRequestSchema,
  LogoutRequestSchema,
  MemberDeleteRequestSchema,
  MemberRequestSchema,
  MessageTemplateRequestSchema,
  MessengerRequestSchema,
  PasswordlessLoginRequestSchema,
  PasswordlessSendRequestSchema,
  PasswordlessStartRequestSchema,
  PreviewMessageTemplateRequestSchema,
  PreviewRequestSchema,
  ReactorRequestSchema,
  RefreshRequestSchema,
  RefreshTokenImportRequestSchema,
  RefreshTokenRevokeRequestSchema,
  RegistrationDeleteRequestSchema,
  RegistrationRequestSchema,
  ReindexRequestSchema,
  SearchRequestSchema,
  SendRequestSchema,
  SystemConfigurationRequestSchema,
  TenantDeleteRequestSchema,
  TenantManagerConfigurationRequestSchema,
  TenantManagerIdentityProviderTypeConfigurationRequestSchema,
  TenantRequestSchema,
  TenantSearchRequestSchema,
  ThemeRequestSchema,
  ThemeSearchRequestSchema,
  TwoFactorDisableRequestSchema,
  TwoFactorLoginRequestSchema,
  TwoFactorRequestSchema,
  TwoFactorSendRequestSchema,
  TwoFactorStartRequestSchema,
  TwoFactorStatusRequestSchema,
  TwoFactorUpdateRequestSchema,
  UserActionReasonRequestSchema,
  UserActionRequestSchema,
  UserCommentRequestSchema,
  UserCommentSearchRequestSchema,
  UserConsentRequestSchema,
  UserDeleteRequestSchema,
  UserDeleteSingleRequestSchema,
  UserRequestSchema,
  VerifyCompleteRequestSchema,
  VerifyEmailRequestSchema,
  VerifyRegistrationRequestSchema,
  VerifyRequestSchema,
  VerifySendRequestSchema,
  VerifyStartRequestSchema,
  WebAuthnCredentialImportRequestSchema,
  WebAuthnLoginRequestSchema,
  WebAuthnRegisterCompleteRequestSchema,
  WebAuthnRegisterStartRequestSchema,
  WebAuthnStartRequestSchema,
  WebhookEventLogSearchRequestSchema,
  WebhookRequestSchema,
  WebhookSearchRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .post('/api/api-key', tbValidator('json', APIKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/api-key/:keyId',
    tbValidator('param', Type.Object({ keyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/api-key/:keyId',
    tbValidator('param', Type.Object({ keyId: Type.String() })),
    tbValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/api-key/:keyId',
    tbValidator('param', Type.Object({ keyId: Type.String() })),
    tbValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/api-key/:keyId',
    tbValidator('param', Type.Object({ keyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/api-key/:keyId',
    tbValidator('param', Type.Object({ keyId: Type.String() })),
    tbValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application',
    tbValidator('query', Type.Object({ inactive: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/application/search', tbValidator('json', ApplicationSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/application/:applicationId',
    tbValidator('param', Type.Object({ applicationId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId',
    tbValidator('param', Type.Object({ applicationId: Type.String() })),
    tbValidator('query', Type.Object({ reactivate: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId',
    tbValidator('param', Type.Object({ applicationId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId',
    tbValidator('param', Type.Object({ applicationId: Type.String() })),
    tbValidator('query', Type.Object({ hardDelete: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId',
    tbValidator('param', Type.Object({ applicationId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application/:applicationId/oauth-configuration',
    tbValidator('param', Type.Object({ applicationId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/role',
    tbValidator('param', Type.Object({ applicationId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId/role/:roleId',
    tbValidator('param', Type.Object({ applicationId: Type.String(), roleId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/role/:roleId',
    tbValidator('param', Type.Object({ applicationId: Type.String(), roleId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId/role/:roleId',
    tbValidator('param', Type.Object({ applicationId: Type.String(), roleId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId/role/:roleId',
    tbValidator('param', Type.Object({ applicationId: Type.String(), roleId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/scope',
    tbValidator('param', Type.Object({ applicationId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ApplicationOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application/:applicationId/scope/:scopeId',
    tbValidator('param', Type.Object({ applicationId: Type.String(), scopeId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId/scope/:scopeId',
    tbValidator('param', Type.Object({ applicationId: Type.String(), scopeId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ApplicationOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/scope/:scopeId',
    tbValidator('param', Type.Object({ applicationId: Type.String(), scopeId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ApplicationOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId/scope/:scopeId',
    tbValidator('param', Type.Object({ applicationId: Type.String(), scopeId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId/scope/:scopeId',
    tbValidator('param', Type.Object({ applicationId: Type.String(), scopeId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ApplicationOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cimd/domain', (c) => { throw new Error('Not implemented') })
  .post('/api/cimd/domain', tbValidator('json', CimdDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/cimd/domain/search', tbValidator('json', CimdDomainSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/cimd/domain/:domainId',
    tbValidator('param', Type.Object({ domainId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cimd/domain/:domainId',
    tbValidator('param', Type.Object({ domainId: Type.String() })),
    tbValidator('json', CimdDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId',
    tbValidator('param', Type.Object({ domainId: Type.String() })),
    tbValidator('json', CimdDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/domain/:domainId',
    tbValidator('param', Type.Object({ domainId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/cimd/domain/:domainId',
    tbValidator('param', Type.Object({ domainId: Type.String() })),
    tbValidator('json', CimdDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId/scope',
    tbValidator('param', Type.Object({ domainId: Type.String() })),
    tbValidator('json', CimdDomainOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    tbValidator('param', Type.Object({ domainId: Type.String(), scopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    tbValidator('param', Type.Object({ domainId: Type.String(), scopeId: Type.String() })),
    tbValidator('json', CimdDomainOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    tbValidator('param', Type.Object({ domainId: Type.String(), scopeId: Type.String() })),
    tbValidator('json', CimdDomainOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    tbValidator('param', Type.Object({ domainId: Type.String(), scopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    tbValidator('param', Type.Object({ domainId: Type.String(), scopeId: Type.String() })),
    tbValidator('json', CimdDomainOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/registration/search',
    tbValidator('json', CimdClientRegistrationSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cimd/registration/:registrationId',
    tbValidator('param', Type.Object({ registrationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/registration/:registrationId',
    tbValidator('param', Type.Object({ registrationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/connector', (c) => { throw new Error('Not implemented') })
  .post('/api/connector', tbValidator('json', ConnectorRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/connector/:connectorId',
    tbValidator('param', Type.Object({ connectorId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/connector/:connectorId',
    tbValidator('param', Type.Object({ connectorId: Type.String() })),
    tbValidator('json', ConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/connector/:connectorId',
    tbValidator('param', Type.Object({ connectorId: Type.String() })),
    tbValidator('json', ConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/connector/:connectorId',
    tbValidator('param', Type.Object({ connectorId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/connector/:connectorId',
    tbValidator('param', Type.Object({ connectorId: Type.String() })),
    tbValidator('json', ConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent/search',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        numberOfResults: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        startRow: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/consent/search', tbValidator('json', ConsentSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/consent/:consentId',
    tbValidator('param', Type.Object({ consentId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/consent/:consentId',
    tbValidator('param', Type.Object({ consentId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent/:consentId',
    tbValidator('param', Type.Object({ consentId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/consent/:consentId',
    tbValidator('param', Type.Object({ consentId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/consent/:consentId',
    tbValidator('param', Type.Object({ consentId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/send/:emailTemplateId',
    tbValidator('param', Type.Object({ emailTemplateId: Type.String() })),
    tbValidator('json', SendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/email/template',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', EmailTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/email/template/preview', tbValidator('json', PreviewRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/email/template/search',
    tbValidator('json', EmailTemplateSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/email/template/:emailTemplateId',
    tbValidator('param', Type.Object({ emailTemplateId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/email/template/:emailTemplateId',
    tbValidator('param', Type.Object({ emailTemplateId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', EmailTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template/:emailTemplateId',
    tbValidator('param', Type.Object({ emailTemplateId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', EmailTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/email/template/:emailTemplateId',
    tbValidator('param', Type.Object({ emailTemplateId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/email/template/:emailTemplateId',
    tbValidator('param', Type.Object({ emailTemplateId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', EmailTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', EntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/grant/search',
    tbValidator(
      'query',
      Type.Object({
        entityId: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        userId: Type.Optional(Type.String()),
        numberOfResults: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        startRow: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/entity/grant/search', tbValidator('json', EntityGrantSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/entity/search',
    tbValidator('query', Type.Object({ ids: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/entity/search', (c) => { throw new Error('Not implemented') })
  .post('/api/entity/search', tbValidator('json', EntitySearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/entity/type', (c) => { throw new Error('Not implemented') })
  .post('/api/entity/type', tbValidator('json', EntityTypeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/entity/type/search',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        numberOfResults: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        startRow: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/entity/type/search', tbValidator('json', EntityTypeSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/entity/type/:entityTypeId',
    tbValidator('param', Type.Object({ entityTypeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/type/:entityTypeId',
    tbValidator('param', Type.Object({ entityTypeId: Type.String() })),
    tbValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId',
    tbValidator('param', Type.Object({ entityTypeId: Type.String() })),
    tbValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/type/:entityTypeId',
    tbValidator('param', Type.Object({ entityTypeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/type/:entityTypeId',
    tbValidator('param', Type.Object({ entityTypeId: Type.String() })),
    tbValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId/permission',
    tbValidator('param', Type.Object({ entityTypeId: Type.String() })),
    tbValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    tbValidator('param', Type.Object({ entityTypeId: Type.String(), permissionId: Type.String() })),
    tbValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    tbValidator('param', Type.Object({ entityTypeId: Type.String(), permissionId: Type.String() })),
    tbValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    tbValidator('param', Type.Object({ entityTypeId: Type.String(), permissionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    tbValidator('param', Type.Object({ entityTypeId: Type.String(), permissionId: Type.String() })),
    tbValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/:entityId',
    tbValidator('param', Type.Object({ entityId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/:entityId',
    tbValidator('param', Type.Object({ entityId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', EntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/:entityId',
    tbValidator('param', Type.Object({ entityId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', EntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/:entityId',
    tbValidator('param', Type.Object({ entityId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/:entityId',
    tbValidator('param', Type.Object({ entityId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', EntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/:entityId/grant',
    tbValidator('param', Type.Object({ entityId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        recipientEntityId: Type.Optional(Type.String()),
        userId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/:entityId/grant',
    tbValidator('param', Type.Object({ entityId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', EntityGrantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/:entityId/grant',
    tbValidator('param', Type.Object({ entityId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        recipientEntityId: Type.Optional(Type.String()),
        userId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/form', (c) => { throw new Error('Not implemented') })
  .post('/api/form', tbValidator('json', FormRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/form/field', (c) => { throw new Error('Not implemented') })
  .post('/api/form/field', tbValidator('json', FormFieldRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/form/field/:fieldId',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/form/field/:fieldId',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator('json', FormFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/form/field/:fieldId',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator('json', FormFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/form/field/:fieldId',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/form/field/:fieldId',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator('json', FormFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/form/:formId', tbValidator('param', Type.Object({ formId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/form/:formId',
    tbValidator('param', Type.Object({ formId: Type.String() })),
    tbValidator('json', FormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/form/:formId',
    tbValidator('param', Type.Object({ formId: Type.String() })),
    tbValidator('json', FormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/form/:formId',
    tbValidator('param', Type.Object({ formId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/form/:formId',
    tbValidator('param', Type.Object({ formId: Type.String() })),
    tbValidator('json', FormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/group',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/group/member', tbValidator('json', MemberRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/group/member', tbValidator('json', MemberRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/group/member', tbValidator('json', MemberDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/group/member/search', tbValidator('json', GroupMemberSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/group/search', tbValidator('json', GroupSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/group/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/group/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/group/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/group/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/identity-provider',
    tbValidator('query', Type.Object({ type: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/identity-provider', tbValidator('json', IdentityProviderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/identity-provider/link',
    tbValidator(
      'query',
      Type.Object({
        identityProviderId: Type.Optional(Type.String()),
        userId: Type.Optional(Type.String()),
        identityProviderUserId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/link',
    tbValidator('json', IdentityProviderLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-provider/link',
    tbValidator(
      'query',
      Type.Object({
        identityProviderId: Type.Optional(Type.String()),
        identityProviderUserId: Type.Optional(Type.String()),
        userId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/link/pending/:pendingLinkId',
    tbValidator('param', Type.Object({ pendingLinkId: Type.String() })),
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/login',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', IdentityProviderLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/lookup',
    tbValidator(
      'query',
      Type.Object({ domain: Type.Optional(Type.String()), tenantId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/search',
    tbValidator(
      'query',
      Type.Object({
        applicationId: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        numberOfResults: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        startRow: Type.Optional(Type.String()),
        tenantId: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/search',
    tbValidator('json', IdentityProviderSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/start',
    tbValidator('json', IdentityProviderStartLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/test',
    tbValidator('query', Type.Object({ connectionTestId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/test',
    tbValidator('json', IdentityProviderConnectionTestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/:identityProviderId',
    tbValidator('param', Type.Object({ identityProviderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/identity-provider/:identityProviderId',
    tbValidator('param', Type.Object({ identityProviderId: Type.String() })),
    tbValidator('json', IdentityProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/:identityProviderId',
    tbValidator('param', Type.Object({ identityProviderId: Type.String() })),
    tbValidator('json', IdentityProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-provider/:identityProviderId',
    tbValidator('param', Type.Object({ identityProviderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/identity-provider/:identityProviderId',
    tbValidator('param', Type.Object({ identityProviderId: Type.String() })),
    tbValidator('json', IdentityProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/identity/verify', tbValidator('json', VerifyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/identity/verify/complete',
    tbValidator('json', VerifyCompleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/identity/verify/send', tbValidator('json', VerifySendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/identity/verify/start', tbValidator('json', VerifyStartRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/integration', (c) => { throw new Error('Not implemented') })
  .put('/api/integration', tbValidator('json', IntegrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/integration', tbValidator('json', IntegrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/ip-acl', tbValidator('json', IPAccessControlListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ip-acl/search',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        numberOfResults: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        startRow: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ip-acl/search',
    tbValidator('json', IPAccessControlListSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ip-acl/:accessControlListId',
    tbValidator('param', Type.Object({ accessControlListId: Type.String() })),
    tbValidator('json', IPAccessControlListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ip-acl/:accessControlListId',
    tbValidator('param', Type.Object({ accessControlListId: Type.String() })),
    tbValidator('json', IPAccessControlListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ip-acl/:accessControlListId',
    tbValidator('param', Type.Object({ accessControlListId: Type.String() })),
    tbValidator('json', IPAccessControlListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ip-acl/:ipAccessControlListId',
    tbValidator('param', Type.Object({ ipAccessControlListId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ip-acl/:ipAccessControlListId',
    tbValidator('param', Type.Object({ ipAccessControlListId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/issue',
    tbValidator(
      'query',
      Type.Object({
        applicationId: Type.Optional(Type.String()),
        refreshToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/public-key',
    tbValidator(
      'query',
      Type.Object({
        applicationId: Type.Optional(Type.String()),
        kid: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/jwt/reconcile', tbValidator('json', IdentityProviderLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jwt/refresh',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/jwt/refresh', tbValidator('json', RefreshRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/jwt/refresh',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String()),
        applicationId: Type.Optional(Type.String()),
        token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', RefreshTokenRevokeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/refresh/:tokenId',
    tbValidator('param', Type.Object({ tokenId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jwt/refresh/:tokenId',
    tbValidator('param', Type.Object({ tokenId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/jwt/validate', (c) => { throw new Error('Not implemented') })
  .post('/api/jwt/vend', tbValidator('json', JWTVendRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/key', (c) => { throw new Error('Not implemented') })
  .post('/api/key/generate', tbValidator('json', KeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/key/generate/:keyId',
    tbValidator('param', Type.Object({ keyId: Type.String() })),
    tbValidator('json', KeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/key/import', tbValidator('json', KeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/key/import/:keyId',
    tbValidator('param', Type.Object({ keyId: Type.String() })),
    tbValidator('json', KeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/key/search',
    tbValidator(
      'query',
      Type.Object({
        algorithm: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        numberOfResults: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        startRow: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/key/search', tbValidator('json', KeySearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/key/:keyId', tbValidator('param', Type.Object({ keyId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/key/:keyId',
    tbValidator('param', Type.Object({ keyId: Type.String() })),
    tbValidator('json', KeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/key/:keyId', tbValidator('param', Type.Object({ keyId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/lambda',
    tbValidator('query', Type.Object({ type: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/lambda', tbValidator('json', LambdaRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/lambda/search', tbValidator('json', LambdaSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/lambda/:lambdaId',
    tbValidator('param', Type.Object({ lambdaId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lambda/:lambdaId',
    tbValidator('param', Type.Object({ lambdaId: Type.String() })),
    tbValidator('json', LambdaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda/:lambdaId',
    tbValidator('param', Type.Object({ lambdaId: Type.String() })),
    tbValidator('json', LambdaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lambda/:lambdaId',
    tbValidator('param', Type.Object({ lambdaId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lambda/:lambdaId',
    tbValidator('param', Type.Object({ lambdaId: Type.String() })),
    tbValidator('json', LambdaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/login',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', LoginPingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/login',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', LoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/login/:userId/:applicationId',
    tbValidator('param', Type.Object({ userId: Type.String(), applicationId: Type.String() })),
    tbValidator('query', Type.Object({ ipAddress: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logout',
    tbValidator(
      'query',
      Type.Object({
        global: Type.Optional(Type.String()),
        refreshToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', LogoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/message/template', (c) => { throw new Error('Not implemented') })
  .post('/api/message/template', tbValidator('json', MessageTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/message/template/preview',
    tbValidator('json', PreviewMessageTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/message/template/:messageTemplateId',
    tbValidator('param', Type.Object({ messageTemplateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/message/template/:messageTemplateId',
    tbValidator('param', Type.Object({ messageTemplateId: Type.String() })),
    tbValidator('json', MessageTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/message/template/:messageTemplateId',
    tbValidator('param', Type.Object({ messageTemplateId: Type.String() })),
    tbValidator('json', MessageTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/message/template/:messageTemplateId',
    tbValidator('param', Type.Object({ messageTemplateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/message/template/:messageTemplateId',
    tbValidator('param', Type.Object({ messageTemplateId: Type.String() })),
    tbValidator('json', MessageTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/messenger', (c) => { throw new Error('Not implemented') })
  .post('/api/messenger', tbValidator('json', MessengerRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/messenger/:messengerId',
    tbValidator('param', Type.Object({ messengerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/messenger/:messengerId',
    tbValidator('param', Type.Object({ messengerId: Type.String() })),
    tbValidator('json', MessengerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/messenger/:messengerId',
    tbValidator('param', Type.Object({ messengerId: Type.String() })),
    tbValidator('json', MessengerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/messenger/:messengerId',
    tbValidator('param', Type.Object({ messengerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/messenger/:messengerId',
    tbValidator('param', Type.Object({ messengerId: Type.String() })),
    tbValidator('json', MessengerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/passwordless/login', tbValidator('json', PasswordlessLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/passwordless/send', tbValidator('json', PasswordlessSendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/passwordless/start', tbValidator('json', PasswordlessStartRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/reactor', (c) => { throw new Error('Not implemented') })
  .put('/api/reactor', (c) => { throw new Error('Not implemented') })
  .post('/api/reactor', tbValidator('json', ReactorRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/reactor', (c) => { throw new Error('Not implemented') })
  .get('/api/reactor/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/report/daily-active-user',
    tbValidator(
      'query',
      Type.Object({
        applicationId: Type.Optional(Type.String()),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/login',
    tbValidator(
      'query',
      Type.Object({
        applicationId: Type.Optional(Type.String()),
        loginId: Type.Optional(Type.String()),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        loginIdTypes: Type.Optional(Type.Array(Type.String())),
        userId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/monthly-active-user',
    tbValidator(
      'query',
      Type.Object({
        applicationId: Type.Optional(Type.String()),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/registration',
    tbValidator(
      'query',
      Type.Object({
        applicationId: Type.Optional(Type.String()),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/totals',
    tbValidator('query', Type.Object({ excludes: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/status', (c) => { throw new Error('Not implemented') })
  .get('/api/system-configuration', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/system-configuration',
    tbValidator('json', SystemConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/system-configuration',
    tbValidator('json', SystemConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/system/audit-log', tbValidator('json', AuditLogRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/system/audit-log/search', tbValidator('json', AuditLogSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/system/audit-log/:auditLogId',
    tbValidator('param', Type.Object({ auditLogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/system/event-log/search', tbValidator('json', EventLogSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/system/event-log/:eventLogId',
    tbValidator('param', Type.Object({ eventLogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/login-record/search',
    tbValidator('json', LoginRecordSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/system/reindex', (c) => { throw new Error('Not implemented') })
  .post('/api/system/reindex', tbValidator('json', ReindexRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/system/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/system/webhook-attempt-log/:webhookAttemptLogId',
    tbValidator('param', Type.Object({ webhookAttemptLogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/webhook-event-log/search',
    tbValidator('json', WebhookEventLogSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/webhook-event-log/:webhookEventLogId',
    tbValidator('param', Type.Object({ webhookEventLogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tenant',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', TenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tenant-manager', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/tenant-manager',
    tbValidator('json', TenantManagerConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant-manager',
    tbValidator('json', TenantManagerConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tenant-manager/identity-provider/:type',
    tbValidator('param', Type.Object({ type: Type.String() })),
    tbValidator('json', TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant-manager/identity-provider/:type',
    tbValidator('param', Type.Object({ type: Type.String() })),
    tbValidator('json', TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tenant-manager/identity-provider/:type',
    tbValidator('param', Type.Object({ type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant-manager/identity-provider/:type',
    tbValidator('param', Type.Object({ type: Type.String() })),
    tbValidator('json', TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tenant/password-validation-rules', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tenant/password-validation-rules/:tenantId',
    tbValidator('param', Type.Object({ tenantId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/tenant/search', tbValidator('json', TenantSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tenant/:tenantId',
    tbValidator('param', Type.Object({ tenantId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tenant/:tenantId',
    tbValidator('param', Type.Object({ tenantId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', TenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant/:tenantId',
    tbValidator('param', Type.Object({ tenantId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', TenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tenant/:tenantId',
    tbValidator('param', Type.Object({ tenantId: Type.String() })),
    tbValidator('query', Type.Object({ async: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', TenantDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant/:tenantId',
    tbValidator('param', Type.Object({ tenantId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', TenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/theme', (c) => { throw new Error('Not implemented') })
  .post('/api/theme', tbValidator('json', ThemeRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/theme/search', tbValidator('json', ThemeSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/theme/:themeId',
    tbValidator('param', Type.Object({ themeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/theme/:themeId',
    tbValidator('param', Type.Object({ themeId: Type.String() })),
    tbValidator('json', ThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/theme/:themeId',
    tbValidator('param', Type.Object({ themeId: Type.String() })),
    tbValidator('json', ThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/theme/:themeId',
    tbValidator('param', Type.Object({ themeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/theme/:themeId',
    tbValidator('param', Type.Object({ themeId: Type.String() })),
    tbValidator('json', ThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/two-factor/login', tbValidator('json', TwoFactorLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/two-factor/secret', (c) => { throw new Error('Not implemented') })
  .post('/api/two-factor/send', tbValidator('json', TwoFactorSendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/two-factor/send/:twoFactorId',
    tbValidator('param', Type.Object({ twoFactorId: Type.String() })),
    tbValidator('json', TwoFactorSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/two-factor/start', tbValidator('json', TwoFactorStartRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/two-factor/status', tbValidator('json', TwoFactorStatusRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/two-factor/status/:twoFactorTrustId',
    tbValidator('param', Type.Object({ twoFactorTrustId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String()),
        applicationId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user',
    tbValidator(
      'query',
      Type.Object({
        verificationId: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        loginId: Type.Optional(Type.String()),
        loginIdTypes: Type.Optional(Type.Array(Type.String())),
        email: Type.Optional(Type.String()),
        changePasswordId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-action',
    tbValidator('query', Type.Object({ inactive: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', UserActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user-action-reason', (c) => { throw new Error('Not implemented') })
  .post('/api/user-action-reason', tbValidator('json', UserActionReasonRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user-action-reason/:userActionReasonId',
    tbValidator('param', Type.Object({ userActionReasonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user-action-reason/:userActionReasonId',
    tbValidator('param', Type.Object({ userActionReasonId: Type.String() })),
    tbValidator('json', UserActionReasonRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action-reason/:userActionReasonId',
    tbValidator('param', Type.Object({ userActionReasonId: Type.String() })),
    tbValidator('json', UserActionReasonRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user-action-reason/:userActionReasonId',
    tbValidator('param', Type.Object({ userActionReasonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user-action-reason/:userActionReasonId',
    tbValidator('param', Type.Object({ userActionReasonId: Type.String() })),
    tbValidator('json', UserActionReasonRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-action/:userActionId',
    tbValidator('param', Type.Object({ userActionId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user-action/:userActionId',
    tbValidator('param', Type.Object({ userActionId: Type.String() })),
    tbValidator('query', Type.Object({ reactivate: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', UserActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action/:userActionId',
    tbValidator('param', Type.Object({ userActionId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', UserActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user-action/:userActionId',
    tbValidator('param', Type.Object({ userActionId: Type.String() })),
    tbValidator('query', Type.Object({ hardDelete: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user-action/:userActionId',
    tbValidator('param', Type.Object({ userActionId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', UserActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/action',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String()),
        active: Type.Optional(Type.String()),
        preventingLogin: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/action', tbValidator('json', ActionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/action/:actionId',
    tbValidator('param', Type.Object({ actionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/action/:actionId',
    tbValidator('param', Type.Object({ actionId: Type.String() })),
    tbValidator('json', ActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/action/:actionId',
    tbValidator('param', Type.Object({ actionId: Type.String() })),
    tbValidator('json', ActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/bulk',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String()),
        dryRun: Type.Optional(Type.String()),
        hardDelete: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UserDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/change-password',
    tbValidator(
      'query',
      Type.Object({
        loginId: Type.Optional(Type.String()),
        loginIdTypes: Type.Optional(Type.Array(Type.String())),
        ipAddress: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/change-password', tbValidator('json', ChangePasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/change-password/:changePasswordId',
    tbValidator('param', Type.Object({ changePasswordId: Type.String() })),
    tbValidator('query', Type.Object({ ipAddress: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/change-password/:changePasswordId',
    tbValidator('param', Type.Object({ changePasswordId: Type.String() })),
    tbValidator('json', ChangePasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/comment',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', UserCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/comment/search', tbValidator('json', UserCommentSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/comment/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/consent',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/consent', tbValidator('json', UserConsentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/consent/:userConsentId',
    tbValidator('param', Type.Object({ userConsentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/consent/:userConsentId',
    tbValidator('param', Type.Object({ userConsentId: Type.String() })),
    tbValidator('json', UserConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/consent/:userConsentId',
    tbValidator('param', Type.Object({ userConsentId: Type.String() })),
    tbValidator('json', UserConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/consent/:userConsentId',
    tbValidator('param', Type.Object({ userConsentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/consent/:userConsentId',
    tbValidator('param', Type.Object({ userConsentId: Type.String() })),
    tbValidator('json', UserConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/family',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/family',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', FamilyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/family/pending',
    tbValidator('query', Type.Object({ parentEmail: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/family/request', tbValidator('json', FamilyEmailRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/family/:familyId',
    tbValidator('param', Type.Object({ familyId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/family/:familyId',
    tbValidator('param', Type.Object({ familyId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', FamilyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/family/:familyId',
    tbValidator('param', Type.Object({ familyId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', FamilyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/family/:familyId/:userId',
    tbValidator('param', Type.Object({ familyId: Type.String(), userId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/forgot-password', tbValidator('json', ForgotPasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/user/import', tbValidator('json', ImportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/recent-login',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/refresh-token/import',
    tbValidator('json', RefreshTokenImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/registration',
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', RegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/registration/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', RegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/registration/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', RegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/registration/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', RegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/registration/:userId/:applicationId',
    tbValidator('param', Type.Object({ userId: Type.String(), applicationId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/registration/:userId/:applicationId',
    tbValidator('param', Type.Object({ userId: Type.String(), applicationId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', RegistrationDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/search',
    tbValidator('query', Type.Object({ ids: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/user/search', (c) => { throw new Error('Not implemented') })
  .post('/api/user/search', tbValidator('json', SearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/two-factor/recovery-code/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/two-factor/recovery-code/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/two-factor/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('json', TwoFactorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/two-factor/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('json', TwoFactorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/two-factor/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ methodId: Type.Optional(Type.String()), code: Type.Optional(Type.String()) }),
    ),
    tbValidator('json', TwoFactorDisableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/verify-email',
    tbValidator(
      'query',
      Type.Object({
        applicationId: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        sendVerifyEmail: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/verify-email', tbValidator('json', VerifyEmailRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/user/verify-registration',
    tbValidator(
      'query',
      Type.Object({
        email: Type.Optional(Type.String()),
        applicationId: Type.Optional(Type.String()),
        sendVerifyPasswordEmail: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/verify-registration',
    tbValidator('json', VerifyRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('query', Type.Object({ reactivate: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('query', Type.Object({ hardDelete: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', UserDeleteSingleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fusionauth-tenantid': Type.Optional(Type.String()) })),
    tbValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webauthn',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webauthn',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/webauthn/assert', tbValidator('json', WebAuthnLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/webauthn/import',
    tbValidator('json', WebAuthnCredentialImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/webauthn/login', tbValidator('json', WebAuthnLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/webauthn/register/complete',
    tbValidator('json', WebAuthnRegisterCompleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/register/start',
    tbValidator('json', WebAuthnRegisterStartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/webauthn/start', tbValidator('json', WebAuthnStartRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/webauthn/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/webauthn/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/api/webhook', (c) => { throw new Error('Not implemented') })
  .post('/api/webhook', tbValidator('json', WebhookRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/webhook/search',
    tbValidator(
      'query',
      Type.Object({
        description: Type.Optional(Type.String()),
        numberOfResults: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        startRow: Type.Optional(Type.String()),
        tenantId: Type.Optional(Type.String()),
        url: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/webhook/search', tbValidator('json', WebhookSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/webhook/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/webhook/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    tbValidator('json', WebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhook/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    tbValidator('json', WebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhook/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/webhook/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    tbValidator('json', WebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
