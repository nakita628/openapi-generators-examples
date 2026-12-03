import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post('/api/api-key', sValidator('json', APIKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/api-key/:keyId', sValidator('param', z.object({ keyId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/api-key/:keyId',
    sValidator('param', z.object({ keyId: z.string() })),
    sValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/api-key/:keyId',
    sValidator('param', z.object({ keyId: z.string() })),
    sValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/api-key/:keyId', sValidator('param', z.object({ keyId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/api-key/:keyId',
    sValidator('param', z.object({ keyId: z.string() })),
    sValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application',
    sValidator('query', z.object({ inactive: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/application/search', sValidator('json', ApplicationSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/application/:applicationId',
    sValidator('param', z.object({ applicationId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId',
    sValidator('param', z.object({ applicationId: z.string() })),
    sValidator('query', z.object({ reactivate: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId',
    sValidator('param', z.object({ applicationId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId',
    sValidator('param', z.object({ applicationId: z.string() })),
    sValidator('query', z.object({ hardDelete: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId',
    sValidator('param', z.object({ applicationId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application/:applicationId/oauth-configuration',
    sValidator('param', z.object({ applicationId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/role',
    sValidator('param', z.object({ applicationId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId/role/:roleId',
    sValidator('param', z.object({ applicationId: z.string(), roleId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/role/:roleId',
    sValidator('param', z.object({ applicationId: z.string(), roleId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId/role/:roleId',
    sValidator('param', z.object({ applicationId: z.string(), roleId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId/role/:roleId',
    sValidator('param', z.object({ applicationId: z.string(), roleId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/scope',
    sValidator('param', z.object({ applicationId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ApplicationOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator('param', z.object({ applicationId: z.string(), scopeId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator('param', z.object({ applicationId: z.string(), scopeId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ApplicationOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator('param', z.object({ applicationId: z.string(), scopeId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ApplicationOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator('param', z.object({ applicationId: z.string(), scopeId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator('param', z.object({ applicationId: z.string(), scopeId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ApplicationOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cimd/domain', (c) => { throw new Error('Not implemented') })
  .post('/api/cimd/domain', sValidator('json', CimdDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/cimd/domain/search', sValidator('json', CimdDomainSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/cimd/domain/:domainId',
    sValidator('param', z.object({ domainId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cimd/domain/:domainId',
    sValidator('param', z.object({ domainId: z.string() })),
    sValidator('json', CimdDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId',
    sValidator('param', z.object({ domainId: z.string() })),
    sValidator('json', CimdDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/domain/:domainId',
    sValidator('param', z.object({ domainId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/cimd/domain/:domainId',
    sValidator('param', z.object({ domainId: z.string() })),
    sValidator('json', CimdDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId/scope',
    sValidator('param', z.object({ domainId: z.string() })),
    sValidator('json', CimdDomainOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator('param', z.object({ domainId: z.string(), scopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator('param', z.object({ domainId: z.string(), scopeId: z.string() })),
    sValidator('json', CimdDomainOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator('param', z.object({ domainId: z.string(), scopeId: z.string() })),
    sValidator('json', CimdDomainOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator('param', z.object({ domainId: z.string(), scopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator('param', z.object({ domainId: z.string(), scopeId: z.string() })),
    sValidator('json', CimdDomainOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/registration/search',
    sValidator('json', CimdClientRegistrationSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cimd/registration/:registrationId',
    sValidator('param', z.object({ registrationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/registration/:registrationId',
    sValidator('param', z.object({ registrationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/connector', (c) => { throw new Error('Not implemented') })
  .post('/api/connector', sValidator('json', ConnectorRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/connector/:connectorId',
    sValidator('param', z.object({ connectorId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/connector/:connectorId',
    sValidator('param', z.object({ connectorId: z.string() })),
    sValidator('json', ConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/connector/:connectorId',
    sValidator('param', z.object({ connectorId: z.string() })),
    sValidator('json', ConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/connector/:connectorId',
    sValidator('param', z.object({ connectorId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/connector/:connectorId',
    sValidator('param', z.object({ connectorId: z.string() })),
    sValidator('json', ConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent/search',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/consent/search', sValidator('json', ConsentSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/consent/:consentId',
    sValidator('param', z.object({ consentId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/consent/:consentId',
    sValidator('param', z.object({ consentId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent/:consentId',
    sValidator('param', z.object({ consentId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/consent/:consentId',
    sValidator('param', z.object({ consentId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/consent/:consentId',
    sValidator('param', z.object({ consentId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/send/:emailTemplateId',
    sValidator('param', z.object({ emailTemplateId: z.string() })),
    sValidator('json', SendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/email/template',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', EmailTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/email/template/preview', sValidator('json', PreviewRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/email/template/search',
    sValidator('json', EmailTemplateSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/email/template/:emailTemplateId',
    sValidator('param', z.object({ emailTemplateId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/email/template/:emailTemplateId',
    sValidator('param', z.object({ emailTemplateId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', EmailTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template/:emailTemplateId',
    sValidator('param', z.object({ emailTemplateId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', EmailTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/email/template/:emailTemplateId',
    sValidator('param', z.object({ emailTemplateId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/email/template/:emailTemplateId',
    sValidator('param', z.object({ emailTemplateId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', EmailTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', EntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/grant/search',
    sValidator(
      'query',
      z.object({
        entityId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/entity/grant/search', sValidator('json', EntityGrantSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/entity/search',
    sValidator('query', z.object({ ids: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/entity/search', (c) => { throw new Error('Not implemented') })
  .post('/api/entity/search', sValidator('json', EntitySearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/entity/type', (c) => { throw new Error('Not implemented') })
  .post('/api/entity/type', sValidator('json', EntityTypeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/entity/type/search',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/entity/type/search', sValidator('json', EntityTypeSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/entity/type/:entityTypeId',
    sValidator('param', z.object({ entityTypeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/type/:entityTypeId',
    sValidator('param', z.object({ entityTypeId: z.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId',
    sValidator('param', z.object({ entityTypeId: z.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/type/:entityTypeId',
    sValidator('param', z.object({ entityTypeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/type/:entityTypeId',
    sValidator('param', z.object({ entityTypeId: z.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId/permission',
    sValidator('param', z.object({ entityTypeId: z.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    sValidator('param', z.object({ entityTypeId: z.string(), permissionId: z.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    sValidator('param', z.object({ entityTypeId: z.string(), permissionId: z.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    sValidator('param', z.object({ entityTypeId: z.string(), permissionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    sValidator('param', z.object({ entityTypeId: z.string(), permissionId: z.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/:entityId',
    sValidator('param', z.object({ entityId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/:entityId',
    sValidator('param', z.object({ entityId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', EntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/:entityId',
    sValidator('param', z.object({ entityId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', EntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/:entityId',
    sValidator('param', z.object({ entityId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/:entityId',
    sValidator('param', z.object({ entityId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', EntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/:entityId/grant',
    sValidator('param', z.object({ entityId: z.string() })),
    sValidator(
      'query',
      z.object({
        recipientEntityId: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/:entityId/grant',
    sValidator('param', z.object({ entityId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', EntityGrantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/:entityId/grant',
    sValidator('param', z.object({ entityId: z.string() })),
    sValidator(
      'query',
      z.object({
        recipientEntityId: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/form', (c) => { throw new Error('Not implemented') })
  .post('/api/form', sValidator('json', FormRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/form/field', (c) => { throw new Error('Not implemented') })
  .post('/api/form/field', sValidator('json', FormFieldRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/form/field/:fieldId',
    sValidator('param', z.object({ fieldId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/form/field/:fieldId',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator('json', FormFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/form/field/:fieldId',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator('json', FormFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/form/field/:fieldId',
    sValidator('param', z.object({ fieldId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/form/field/:fieldId',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator('json', FormFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/form/:formId', sValidator('param', z.object({ formId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/form/:formId',
    sValidator('param', z.object({ formId: z.string() })),
    sValidator('json', FormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/form/:formId',
    sValidator('param', z.object({ formId: z.string() })),
    sValidator('json', FormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/form/:formId', sValidator('param', z.object({ formId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/form/:formId',
    sValidator('param', z.object({ formId: z.string() })),
    sValidator('json', FormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/group',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/group/member', sValidator('json', MemberRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/group/member', sValidator('json', MemberRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/group/member', sValidator('json', MemberDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/group/member/search', sValidator('json', GroupMemberSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/group/search', sValidator('json', GroupSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/group/:groupId',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/group/:groupId',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group/:groupId',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/group/:groupId',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/group/:groupId',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/identity-provider',
    sValidator('query', z.object({ type: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/identity-provider', sValidator('json', IdentityProviderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/identity-provider/link',
    sValidator(
      'query',
      z.object({
        identityProviderId: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        identityProviderUserId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/link',
    sValidator('json', IdentityProviderLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-provider/link',
    sValidator(
      'query',
      z.object({
        identityProviderId: z.string().exactOptional(),
        identityProviderUserId: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/link/pending/:pendingLinkId',
    sValidator('param', z.object({ pendingLinkId: z.string() })),
    sValidator('query', z.object({ userId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/login',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', IdentityProviderLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/lookup',
    sValidator(
      'query',
      z.object({ domain: z.string().exactOptional(), tenantId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/search',
    sValidator(
      'query',
      z.object({
        applicationId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
        tenantId: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/search',
    sValidator('json', IdentityProviderSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/start',
    sValidator('json', IdentityProviderStartLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/test',
    sValidator('query', z.object({ connectionTestId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/test',
    sValidator('json', IdentityProviderConnectionTestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/:identityProviderId',
    sValidator('param', z.object({ identityProviderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/identity-provider/:identityProviderId',
    sValidator('param', z.object({ identityProviderId: z.string() })),
    sValidator('json', IdentityProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/:identityProviderId',
    sValidator('param', z.object({ identityProviderId: z.string() })),
    sValidator('json', IdentityProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-provider/:identityProviderId',
    sValidator('param', z.object({ identityProviderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/identity-provider/:identityProviderId',
    sValidator('param', z.object({ identityProviderId: z.string() })),
    sValidator('json', IdentityProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/identity/verify', sValidator('json', VerifyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/identity/verify/complete', sValidator('json', VerifyCompleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/identity/verify/send', sValidator('json', VerifySendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/identity/verify/start', sValidator('json', VerifyStartRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/integration', (c) => { throw new Error('Not implemented') })
  .put('/api/integration', sValidator('json', IntegrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/integration', sValidator('json', IntegrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/ip-acl', sValidator('json', IPAccessControlListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ip-acl/search',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/ip-acl/search', sValidator('json', IPAccessControlListSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/ip-acl/:accessControlListId',
    sValidator('param', z.object({ accessControlListId: z.string() })),
    sValidator('json', IPAccessControlListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ip-acl/:accessControlListId',
    sValidator('param', z.object({ accessControlListId: z.string() })),
    sValidator('json', IPAccessControlListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ip-acl/:accessControlListId',
    sValidator('param', z.object({ accessControlListId: z.string() })),
    sValidator('json', IPAccessControlListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ip-acl/:ipAccessControlListId',
    sValidator('param', z.object({ ipAccessControlListId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ip-acl/:ipAccessControlListId',
    sValidator('param', z.object({ ipAccessControlListId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/issue',
    sValidator(
      'query',
      z.object({
        applicationId: z.string().exactOptional(),
        refreshToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/public-key',
    sValidator(
      'query',
      z.object({ applicationId: z.string().exactOptional(), kid: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/jwt/reconcile', sValidator('json', IdentityProviderLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jwt/refresh',
    sValidator('query', z.object({ userId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/jwt/refresh', sValidator('json', RefreshRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/jwt/refresh',
    sValidator(
      'query',
      z.object({
        userId: z.string().exactOptional(),
        applicationId: z.string().exactOptional(),
        token: z.string().exactOptional(),
      }),
    ),
    sValidator('json', RefreshTokenRevokeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/refresh/:tokenId',
    sValidator('param', z.object({ tokenId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jwt/refresh/:tokenId',
    sValidator('param', z.object({ tokenId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/jwt/validate', (c) => { throw new Error('Not implemented') })
  .post('/api/jwt/vend', sValidator('json', JWTVendRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/key', (c) => { throw new Error('Not implemented') })
  .post('/api/key/generate', sValidator('json', KeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/key/generate/:keyId',
    sValidator('param', z.object({ keyId: z.string() })),
    sValidator('json', KeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/key/import', sValidator('json', KeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/key/import/:keyId',
    sValidator('param', z.object({ keyId: z.string() })),
    sValidator('json', KeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/key/search',
    sValidator(
      'query',
      z.object({
        algorithm: z.string().exactOptional(),
        name: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/key/search', sValidator('json', KeySearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/key/:keyId', sValidator('param', z.object({ keyId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/key/:keyId',
    sValidator('param', z.object({ keyId: z.string() })),
    sValidator('json', KeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/key/:keyId', sValidator('param', z.object({ keyId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/lambda',
    sValidator('query', z.object({ type: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/lambda', sValidator('json', LambdaRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/lambda/search', sValidator('json', LambdaSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/lambda/:lambdaId', sValidator('param', z.object({ lambdaId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/lambda/:lambdaId',
    sValidator('param', z.object({ lambdaId: z.string() })),
    sValidator('json', LambdaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda/:lambdaId',
    sValidator('param', z.object({ lambdaId: z.string() })),
    sValidator('json', LambdaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lambda/:lambdaId',
    sValidator('param', z.object({ lambdaId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lambda/:lambdaId',
    sValidator('param', z.object({ lambdaId: z.string() })),
    sValidator('json', LambdaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/login',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', LoginPingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/login',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', LoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/login/:userId/:applicationId',
    sValidator('param', z.object({ userId: z.string(), applicationId: z.string() })),
    sValidator('query', z.object({ ipAddress: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logout',
    sValidator(
      'query',
      z.object({ global: z.string().exactOptional(), refreshToken: z.string().exactOptional() }),
    ),
    sValidator('json', LogoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/message/template', (c) => { throw new Error('Not implemented') })
  .post('/api/message/template', sValidator('json', MessageTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/message/template/preview',
    sValidator('json', PreviewMessageTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/message/template/:messageTemplateId',
    sValidator('param', z.object({ messageTemplateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/message/template/:messageTemplateId',
    sValidator('param', z.object({ messageTemplateId: z.string() })),
    sValidator('json', MessageTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/message/template/:messageTemplateId',
    sValidator('param', z.object({ messageTemplateId: z.string() })),
    sValidator('json', MessageTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/message/template/:messageTemplateId',
    sValidator('param', z.object({ messageTemplateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/message/template/:messageTemplateId',
    sValidator('param', z.object({ messageTemplateId: z.string() })),
    sValidator('json', MessageTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/messenger', (c) => { throw new Error('Not implemented') })
  .post('/api/messenger', sValidator('json', MessengerRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/messenger/:messengerId',
    sValidator('param', z.object({ messengerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/messenger/:messengerId',
    sValidator('param', z.object({ messengerId: z.string() })),
    sValidator('json', MessengerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/messenger/:messengerId',
    sValidator('param', z.object({ messengerId: z.string() })),
    sValidator('json', MessengerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/messenger/:messengerId',
    sValidator('param', z.object({ messengerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/messenger/:messengerId',
    sValidator('param', z.object({ messengerId: z.string() })),
    sValidator('json', MessengerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/passwordless/login', sValidator('json', PasswordlessLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/passwordless/send', sValidator('json', PasswordlessSendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/passwordless/start', sValidator('json', PasswordlessStartRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/reactor', (c) => { throw new Error('Not implemented') })
  .put('/api/reactor', (c) => { throw new Error('Not implemented') })
  .post('/api/reactor', sValidator('json', ReactorRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/reactor', (c) => { throw new Error('Not implemented') })
  .get('/api/reactor/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/report/daily-active-user',
    sValidator(
      'query',
      z.object({
        applicationId: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/login',
    sValidator(
      'query',
      z.object({
        applicationId: z.string().exactOptional(),
        loginId: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        loginIdTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        userId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/monthly-active-user',
    sValidator(
      'query',
      z.object({
        applicationId: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/registration',
    sValidator(
      'query',
      z.object({
        applicationId: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/totals',
    sValidator(
      'query',
      z.object({
        excludes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/status', (c) => { throw new Error('Not implemented') })
  .get('/api/system-configuration', (c) => { throw new Error('Not implemented') })
  .put('/api/system-configuration', sValidator('json', SystemConfigurationRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/system-configuration',
    sValidator('json', SystemConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/system/audit-log', sValidator('json', AuditLogRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/system/audit-log/search', sValidator('json', AuditLogSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/system/audit-log/:auditLogId',
    sValidator('param', z.object({ auditLogId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/system/event-log/search', sValidator('json', EventLogSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/system/event-log/:eventLogId',
    sValidator('param', z.object({ eventLogId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/login-record/search',
    sValidator('json', LoginRecordSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/system/reindex', (c) => { throw new Error('Not implemented') })
  .post('/api/system/reindex', sValidator('json', ReindexRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/system/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/system/webhook-attempt-log/:webhookAttemptLogId',
    sValidator('param', z.object({ webhookAttemptLogId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/webhook-event-log/search',
    sValidator('json', WebhookEventLogSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/webhook-event-log/:webhookEventLogId',
    sValidator('param', z.object({ webhookEventLogId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tenant',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', TenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tenant-manager', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/tenant-manager',
    sValidator('json', TenantManagerConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant-manager',
    sValidator('json', TenantManagerConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tenant-manager/identity-provider/:type',
    sValidator('param', z.object({ type: z.string() })),
    sValidator('json', TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant-manager/identity-provider/:type',
    sValidator('param', z.object({ type: z.string() })),
    sValidator('json', TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tenant-manager/identity-provider/:type',
    sValidator('param', z.object({ type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant-manager/identity-provider/:type',
    sValidator('param', z.object({ type: z.string() })),
    sValidator('json', TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tenant/password-validation-rules', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tenant/password-validation-rules/:tenantId',
    sValidator('param', z.object({ tenantId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/tenant/search', sValidator('json', TenantSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tenant/:tenantId',
    sValidator('param', z.object({ tenantId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tenant/:tenantId',
    sValidator('param', z.object({ tenantId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', TenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant/:tenantId',
    sValidator('param', z.object({ tenantId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', TenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tenant/:tenantId',
    sValidator('param', z.object({ tenantId: z.string() })),
    sValidator('query', z.object({ async: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', TenantDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant/:tenantId',
    sValidator('param', z.object({ tenantId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', TenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/theme', (c) => { throw new Error('Not implemented') })
  .post('/api/theme', sValidator('json', ThemeRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/theme/search', sValidator('json', ThemeSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/theme/:themeId', sValidator('param', z.object({ themeId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/theme/:themeId',
    sValidator('param', z.object({ themeId: z.string() })),
    sValidator('json', ThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/theme/:themeId',
    sValidator('param', z.object({ themeId: z.string() })),
    sValidator('json', ThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/theme/:themeId', sValidator('param', z.object({ themeId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/theme/:themeId',
    sValidator('param', z.object({ themeId: z.string() })),
    sValidator('json', ThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/two-factor/login', sValidator('json', TwoFactorLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/two-factor/secret', (c) => { throw new Error('Not implemented') })
  .post('/api/two-factor/send', sValidator('json', TwoFactorSendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/two-factor/send/:twoFactorId',
    sValidator('param', z.object({ twoFactorId: z.string() })),
    sValidator('json', TwoFactorSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/two-factor/start', sValidator('json', TwoFactorStartRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/two-factor/status', sValidator('json', TwoFactorStatusRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/two-factor/status/:twoFactorTrustId',
    sValidator('param', z.object({ twoFactorTrustId: z.string() })),
    sValidator(
      'query',
      z.object({ userId: z.string().exactOptional(), applicationId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user',
    sValidator(
      'query',
      z.object({
        verificationId: z.string().exactOptional(),
        username: z.string().exactOptional(),
        loginId: z.string().exactOptional(),
        loginIdTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        email: z.string().exactOptional(),
        changePasswordId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-action',
    sValidator('query', z.object({ inactive: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', UserActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user-action-reason', (c) => { throw new Error('Not implemented') })
  .post('/api/user-action-reason', sValidator('json', UserActionReasonRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user-action-reason/:userActionReasonId',
    sValidator('param', z.object({ userActionReasonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user-action-reason/:userActionReasonId',
    sValidator('param', z.object({ userActionReasonId: z.string() })),
    sValidator('json', UserActionReasonRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action-reason/:userActionReasonId',
    sValidator('param', z.object({ userActionReasonId: z.string() })),
    sValidator('json', UserActionReasonRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user-action-reason/:userActionReasonId',
    sValidator('param', z.object({ userActionReasonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user-action-reason/:userActionReasonId',
    sValidator('param', z.object({ userActionReasonId: z.string() })),
    sValidator('json', UserActionReasonRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-action/:userActionId',
    sValidator('param', z.object({ userActionId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user-action/:userActionId',
    sValidator('param', z.object({ userActionId: z.string() })),
    sValidator('query', z.object({ reactivate: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', UserActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action/:userActionId',
    sValidator('param', z.object({ userActionId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', UserActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user-action/:userActionId',
    sValidator('param', z.object({ userActionId: z.string() })),
    sValidator('query', z.object({ hardDelete: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user-action/:userActionId',
    sValidator('param', z.object({ userActionId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', UserActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/action',
    sValidator(
      'query',
      z.object({
        userId: z.string().exactOptional(),
        active: z.string().exactOptional(),
        preventingLogin: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/action', sValidator('json', ActionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/action/:actionId',
    sValidator('param', z.object({ actionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/action/:actionId',
    sValidator('param', z.object({ actionId: z.string() })),
    sValidator('json', ActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/action/:actionId',
    sValidator('param', z.object({ actionId: z.string() })),
    sValidator('json', ActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/bulk',
    sValidator(
      'query',
      z.object({
        userId: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        hardDelete: z.string().exactOptional(),
      }),
    ),
    sValidator('json', UserDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/change-password',
    sValidator(
      'query',
      z.object({
        loginId: z.string().exactOptional(),
        loginIdTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ipAddress: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/change-password', sValidator('json', ChangePasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/change-password/:changePasswordId',
    sValidator('param', z.object({ changePasswordId: z.string() })),
    sValidator('query', z.object({ ipAddress: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/change-password/:changePasswordId',
    sValidator('param', z.object({ changePasswordId: z.string() })),
    sValidator('json', ChangePasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/comment',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', UserCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/comment/search', sValidator('json', UserCommentSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/comment/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/consent',
    sValidator('query', z.object({ userId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/consent', sValidator('json', UserConsentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/consent/:userConsentId',
    sValidator('param', z.object({ userConsentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/consent/:userConsentId',
    sValidator('param', z.object({ userConsentId: z.string() })),
    sValidator('json', UserConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/consent/:userConsentId',
    sValidator('param', z.object({ userConsentId: z.string() })),
    sValidator('json', UserConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/consent/:userConsentId',
    sValidator('param', z.object({ userConsentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/consent/:userConsentId',
    sValidator('param', z.object({ userConsentId: z.string() })),
    sValidator('json', UserConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/family',
    sValidator('query', z.object({ userId: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/family',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', FamilyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/family/pending',
    sValidator('query', z.object({ parentEmail: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/family/request', sValidator('json', FamilyEmailRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/family/:familyId',
    sValidator('param', z.object({ familyId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/family/:familyId',
    sValidator('param', z.object({ familyId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', FamilyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/family/:familyId',
    sValidator('param', z.object({ familyId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', FamilyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/family/:familyId/:userId',
    sValidator('param', z.object({ familyId: z.string(), userId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/forgot-password', sValidator('json', ForgotPasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/user/import', sValidator('json', ImportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/recent-login',
    sValidator(
      'query',
      z.object({
        userId: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/refresh-token/import',
    sValidator('json', RefreshTokenImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/registration',
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', RegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/registration/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', RegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/registration/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', RegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/registration/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', RegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/registration/:userId/:applicationId',
    sValidator('param', z.object({ userId: z.string(), applicationId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/registration/:userId/:applicationId',
    sValidator('param', z.object({ userId: z.string(), applicationId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', RegistrationDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/search',
    sValidator('query', z.object({ ids: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/user/search', (c) => { throw new Error('Not implemented') })
  .post('/api/user/search', sValidator('json', SearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/two-factor/recovery-code/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/two-factor/recovery-code/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/two-factor/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('json', TwoFactorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/two-factor/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('json', TwoFactorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/two-factor/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({ methodId: z.string().exactOptional(), code: z.string().exactOptional() }),
    ),
    sValidator('json', TwoFactorDisableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/verify-email',
    sValidator(
      'query',
      z.object({
        applicationId: z.string().exactOptional(),
        email: z.string().exactOptional(),
        sendVerifyEmail: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/verify-email', sValidator('json', VerifyEmailRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/user/verify-registration',
    sValidator(
      'query',
      z.object({
        email: z.string().exactOptional(),
        applicationId: z.string().exactOptional(),
        sendVerifyPasswordEmail: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/verify-registration',
    sValidator('json', VerifyRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('query', z.object({ reactivate: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('query', z.object({ hardDelete: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', UserDeleteSingleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() })),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webauthn',
    sValidator('query', z.object({ userId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webauthn',
    sValidator('query', z.object({ userId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/webauthn/assert', sValidator('json', WebAuthnLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/webauthn/import',
    sValidator('json', WebAuthnCredentialImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/webauthn/login', sValidator('json', WebAuthnLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/webauthn/register/complete',
    sValidator('json', WebAuthnRegisterCompleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/register/start',
    sValidator('json', WebAuthnRegisterStartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/webauthn/start', sValidator('json', WebAuthnStartRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/webauthn/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/webauthn/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/webhook', (c) => { throw new Error('Not implemented') })
  .post('/api/webhook', sValidator('json', WebhookRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/webhook/search',
    sValidator(
      'query',
      z.object({
        description: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
        tenantId: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/webhook/search', sValidator('json', WebhookSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/webhook/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/webhook/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    sValidator('json', WebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhook/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    sValidator('json', WebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhook/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/webhook/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    sValidator('json', WebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
