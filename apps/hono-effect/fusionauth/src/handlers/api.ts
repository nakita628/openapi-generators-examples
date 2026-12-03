import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
  .post(
    '/api/api-key',
    sValidator('json', Schema.toStandardSchemaV1(APIKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/api-key/:keyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/api-key/:keyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(APIKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/api-key/:keyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(APIKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/api-key/:keyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/api-key/:keyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(APIKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ inactive: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/search',
    sValidator('json', Schema.toStandardSchemaV1(ApplicationSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application/:applicationId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ reactivate: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ hardDelete: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application/:applicationId/oauth-configuration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/role',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId/role/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/role/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId/role/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId/role/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/scope',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, scopeId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, scopeId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, scopeId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, scopeId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, scopeId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cimd/domain', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cimd/domain',
    sValidator('json', Schema.toStandardSchemaV1(CimdDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/search',
    sValidator('json', Schema.toStandardSchemaV1(CimdDomainSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cimd/domain/:domainId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cimd/domain/:domainId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CimdDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CimdDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/domain/:domainId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/cimd/domain/:domainId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CimdDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId/scope',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CimdDomainOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String, scopeId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String, scopeId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CimdDomainOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String, scopeId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CimdDomainOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String, scopeId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String, scopeId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CimdDomainOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/registration/search',
    sValidator('json', Schema.toStandardSchemaV1(CimdClientRegistrationSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cimd/registration/:registrationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/registration/:registrationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/connector', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/connector',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/connector/:connectorId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectorId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/connector/:connectorId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectorId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/connector/:connectorId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectorId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/connector/:connectorId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectorId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/connector/:connectorId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectorId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent/search',
    sValidator('json', Schema.toStandardSchemaV1(ConsentSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent/:consentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/consent/:consentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent/:consentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/consent/:consentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/consent/:consentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/send/:emailTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/email/template',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmailTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template/preview',
    sValidator('json', Schema.toStandardSchemaV1(PreviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template/search',
    sValidator('json', Schema.toStandardSchemaV1(EmailTemplateSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/email/template/:emailTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/email/template/:emailTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmailTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template/:emailTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmailTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/email/template/:emailTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/email/template/:emailTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmailTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/grant/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/grant/search',
    sValidator('json', Schema.toStandardSchemaV1(EntityGrantSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/entity/search', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/entity/search',
    sValidator('json', Schema.toStandardSchemaV1(EntitySearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/entity/type', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/entity/type',
    sValidator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/type/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/search',
    sValidator('json', Schema.toStandardSchemaV1(EntityTypeSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/type/:entityTypeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/type/:entityTypeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/type/:entityTypeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/type/:entityTypeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId/permission',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ entityTypeId: Schema.String, permissionId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ entityTypeId: Schema.String, permissionId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ entityTypeId: Schema.String, permissionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ entityTypeId: Schema.String, permissionId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/:entityId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/:entityId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/:entityId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/:entityId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/:entityId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/:entityId/grant',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipientEntityId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/:entityId/grant',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntityGrantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/:entityId/grant',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipientEntityId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/form', (c) => { throw new Error('Not implemented') })
  .post('/api/form', sValidator('json', Schema.toStandardSchemaV1(FormRequestSchema)), (c) => { throw new Error('Not implemented') })
  .get('/api/form/field', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/form/field',
    sValidator('json', Schema.toStandardSchemaV1(FormFieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/form/field/:fieldId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/form/field/:fieldId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FormFieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/form/field/:fieldId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FormFieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/form/field/:fieldId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/form/field/:fieldId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FormFieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/form/:formId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/form/:formId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FormRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/form/:formId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FormRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/form/:formId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/form/:formId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FormRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/group',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/group/member',
    sValidator('json', Schema.toStandardSchemaV1(MemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group/member',
    sValidator('json', Schema.toStandardSchemaV1(MemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/group/member',
    sValidator('json', Schema.toStandardSchemaV1(MemberDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group/member/search',
    sValidator('json', Schema.toStandardSchemaV1(GroupMemberSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group/search',
    sValidator('json', Schema.toStandardSchemaV1(GroupSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/group/:groupId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/group/:groupId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group/:groupId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/group/:groupId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/group/:groupId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/identity-provider',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider',
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/link',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identityProviderId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          identityProviderUserId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/link',
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-provider/link',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identityProviderId: Schema.optionalKey(Schema.String),
          identityProviderUserId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/link/pending/:pendingLinkId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pendingLinkId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/login',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/lookup',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.optionalKey(Schema.String),
          tenantId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
          tenantId: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/search',
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/start',
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderStartLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/test',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionTestId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/test',
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderConnectionTestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/:identityProviderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ identityProviderId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/identity-provider/:identityProviderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ identityProviderId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/:identityProviderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ identityProviderId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-provider/:identityProviderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ identityProviderId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/identity-provider/:identityProviderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ identityProviderId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity/verify',
    sValidator('json', Schema.toStandardSchemaV1(VerifyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity/verify/complete',
    sValidator('json', Schema.toStandardSchemaV1(VerifyCompleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity/verify/send',
    sValidator('json', Schema.toStandardSchemaV1(VerifySendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity/verify/start',
    sValidator('json', Schema.toStandardSchemaV1(VerifyStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/integration', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/integration',
    sValidator('json', Schema.toStandardSchemaV1(IntegrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/integration',
    sValidator('json', Schema.toStandardSchemaV1(IntegrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ip-acl',
    sValidator('json', Schema.toStandardSchemaV1(IPAccessControlListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ip-acl/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ip-acl/search',
    sValidator('json', Schema.toStandardSchemaV1(IPAccessControlListSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ip-acl/:accessControlListId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accessControlListId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IPAccessControlListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ip-acl/:accessControlListId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accessControlListId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IPAccessControlListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ip-acl/:accessControlListId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accessControlListId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IPAccessControlListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ip-acl/:ipAccessControlListId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ipAccessControlListId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ip-acl/:ipAccessControlListId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ipAccessControlListId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/issue',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          refreshToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/public-key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          kid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jwt/reconcile',
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/refresh',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jwt/refresh',
    sValidator('json', Schema.toStandardSchemaV1(RefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jwt/refresh',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RefreshTokenRevokeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/refresh/:tokenId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jwt/refresh/:tokenId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/jwt/validate', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/jwt/vend',
    sValidator('json', Schema.toStandardSchemaV1(JWTVendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/key', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/key/generate',
    sValidator('json', Schema.toStandardSchemaV1(KeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/key/generate/:keyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(KeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/key/import',
    sValidator('json', Schema.toStandardSchemaV1(KeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/key/import/:keyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(KeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/key/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          algorithm: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/key/search',
    sValidator('json', Schema.toStandardSchemaV1(KeySearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/key/:keyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/key/:keyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(KeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/key/:keyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lambda',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda',
    sValidator('json', Schema.toStandardSchemaV1(LambdaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda/search',
    sValidator('json', Schema.toStandardSchemaV1(LambdaSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lambda/:lambdaId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ lambdaId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lambda/:lambdaId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ lambdaId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LambdaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda/:lambdaId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ lambdaId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LambdaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lambda/:lambdaId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ lambdaId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lambda/:lambdaId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ lambdaId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LambdaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/login',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LoginPingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/login',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/login/:userId/:applicationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, applicationId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ipAddress: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logout',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          global: Schema.optionalKey(Schema.String),
          refreshToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LogoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/message/template', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/message/template',
    sValidator('json', Schema.toStandardSchemaV1(MessageTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/message/template/preview',
    sValidator('json', Schema.toStandardSchemaV1(PreviewMessageTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/message/template/:messageTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ messageTemplateId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/message/template/:messageTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ messageTemplateId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MessageTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/message/template/:messageTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ messageTemplateId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MessageTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/message/template/:messageTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ messageTemplateId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/message/template/:messageTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ messageTemplateId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MessageTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/messenger', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/messenger',
    sValidator('json', Schema.toStandardSchemaV1(MessengerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/messenger/:messengerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ messengerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/messenger/:messengerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ messengerId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MessengerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/messenger/:messengerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ messengerId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MessengerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/messenger/:messengerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ messengerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/messenger/:messengerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ messengerId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MessengerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/passwordless/login',
    sValidator('json', Schema.toStandardSchemaV1(PasswordlessLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/passwordless/send',
    sValidator('json', Schema.toStandardSchemaV1(PasswordlessSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/passwordless/start',
    sValidator('json', Schema.toStandardSchemaV1(PasswordlessStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/reactor', (c) => { throw new Error('Not implemented') })
  .put('/api/reactor', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/reactor',
    sValidator('json', Schema.toStandardSchemaV1(ReactorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/reactor', (c) => { throw new Error('Not implemented') })
  .get('/api/reactor/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/report/daily-active-user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/login',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          loginId: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          loginIdTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/monthly-active-user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/registration',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/totals',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          excludes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/status', (c) => { throw new Error('Not implemented') })
  .get('/api/system-configuration', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/system-configuration',
    sValidator('json', Schema.toStandardSchemaV1(SystemConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/system-configuration',
    sValidator('json', Schema.toStandardSchemaV1(SystemConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/audit-log',
    sValidator('json', Schema.toStandardSchemaV1(AuditLogRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/audit-log/search',
    sValidator('json', Schema.toStandardSchemaV1(AuditLogSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/audit-log/:auditLogId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ auditLogId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/event-log/search',
    sValidator('json', Schema.toStandardSchemaV1(EventLogSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/event-log/:eventLogId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventLogId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/login-record/search',
    sValidator('json', Schema.toStandardSchemaV1(LoginRecordSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/system/reindex', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/system/reindex',
    sValidator('json', Schema.toStandardSchemaV1(ReindexRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/system/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/system/webhook-attempt-log/:webhookAttemptLogId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookAttemptLogId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/webhook-event-log/search',
    sValidator('json', Schema.toStandardSchemaV1(WebhookEventLogSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/webhook-event-log/:webhookEventLogId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookEventLogId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tenant',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TenantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tenant-manager', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/tenant-manager',
    sValidator('json', Schema.toStandardSchemaV1(TenantManagerConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant-manager',
    sValidator('json', Schema.toStandardSchemaV1(TenantManagerConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tenant-manager/identity-provider/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant-manager/identity-provider/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tenant-manager/identity-provider/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant-manager/identity-provider/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tenant/password-validation-rules', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tenant/password-validation-rules/:tenantId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant/search',
    sValidator('json', Schema.toStandardSchemaV1(TenantSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tenant/:tenantId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tenant/:tenantId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TenantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant/:tenantId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TenantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tenant/:tenantId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ async: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TenantDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant/:tenantId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TenantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/theme', (c) => { throw new Error('Not implemented') })
  .post('/api/theme', sValidator('json', Schema.toStandardSchemaV1(ThemeRequestSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/theme/search',
    sValidator('json', Schema.toStandardSchemaV1(ThemeSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/theme/:themeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/theme/:themeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ThemeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/theme/:themeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ThemeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/theme/:themeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/theme/:themeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ThemeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/two-factor/login',
    sValidator('json', Schema.toStandardSchemaV1(TwoFactorLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/two-factor/secret', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/two-factor/send',
    sValidator('json', Schema.toStandardSchemaV1(TwoFactorSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/two-factor/send/:twoFactorId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ twoFactorId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TwoFactorSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/two-factor/start',
    sValidator('json', Schema.toStandardSchemaV1(TwoFactorStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/two-factor/status',
    sValidator('json', Schema.toStandardSchemaV1(TwoFactorStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/two-factor/status/:twoFactorTrustId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ twoFactorTrustId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verificationId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          loginId: Schema.optionalKey(Schema.String),
          loginIdTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          email: Schema.optionalKey(Schema.String),
          changePasswordId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-action',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ inactive: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user-action-reason', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/user-action-reason',
    sValidator('json', Schema.toStandardSchemaV1(UserActionReasonRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-action-reason/:userActionReasonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userActionReasonId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user-action-reason/:userActionReasonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userActionReasonId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserActionReasonRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action-reason/:userActionReasonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userActionReasonId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserActionReasonRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user-action-reason/:userActionReasonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userActionReasonId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user-action-reason/:userActionReasonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userActionReasonId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserActionReasonRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-action/:userActionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userActionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user-action/:userActionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userActionId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ reactivate: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action/:userActionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userActionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user-action/:userActionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userActionId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ hardDelete: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user-action/:userActionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userActionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/action',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.String),
          preventingLogin: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/action',
    sValidator('json', Schema.toStandardSchemaV1(ActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/action/:actionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/action/:actionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/action/:actionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          hardDelete: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/change-password',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginId: Schema.optionalKey(Schema.String),
          loginIdTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ipAddress: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/change-password',
    sValidator('json', Schema.toStandardSchemaV1(ChangePasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/change-password/:changePasswordId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ changePasswordId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ipAddress: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/change-password/:changePasswordId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ changePasswordId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChangePasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/comment',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserCommentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/comment/search',
    sValidator('json', Schema.toStandardSchemaV1(UserCommentSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/comment/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/consent',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/consent',
    sValidator('json', Schema.toStandardSchemaV1(UserConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/consent/:userConsentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userConsentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/consent/:userConsentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userConsentId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/consent/:userConsentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userConsentId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/consent/:userConsentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userConsentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/consent/:userConsentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userConsentId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/family',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/family',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FamilyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/family/pending',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ parentEmail: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/family/request',
    sValidator('json', Schema.toStandardSchemaV1(FamilyEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/family/:familyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ familyId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/family/:familyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ familyId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FamilyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/family/:familyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ familyId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FamilyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/family/:familyId/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ familyId: Schema.String, userId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/forgot-password',
    sValidator('json', Schema.toStandardSchemaV1(ForgotPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/import',
    sValidator('json', Schema.toStandardSchemaV1(ImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/recent-login',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/refresh-token/import',
    sValidator('json', Schema.toStandardSchemaV1(RefreshTokenImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/registration',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/registration/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/registration/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/registration/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/registration/:userId/:applicationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, applicationId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/registration/:userId/:applicationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, applicationId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RegistrationDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/user/search', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/user/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/two-factor/recovery-code/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/two-factor/recovery-code/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/two-factor/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TwoFactorUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/two-factor/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TwoFactorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/two-factor/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          methodId: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TwoFactorDisableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/verify-email',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          sendVerifyEmail: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/verify-email',
    sValidator('json', Schema.toStandardSchemaV1(VerifyEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/verify-registration',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
          sendVerifyPasswordEmail: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/verify-registration',
    sValidator('json', Schema.toStandardSchemaV1(VerifyRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ reactivate: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ hardDelete: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserDeleteSingleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webauthn',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webauthn',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/assert',
    sValidator('json', Schema.toStandardSchemaV1(WebAuthnLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/import',
    sValidator('json', Schema.toStandardSchemaV1(WebAuthnCredentialImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/login',
    sValidator('json', Schema.toStandardSchemaV1(WebAuthnLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/register/complete',
    sValidator('json', Schema.toStandardSchemaV1(WebAuthnRegisterCompleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/register/start',
    sValidator('json', Schema.toStandardSchemaV1(WebAuthnRegisterStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/start',
    sValidator('json', Schema.toStandardSchemaV1(WebAuthnStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webauthn/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webauthn/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/webhook', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/webhook',
    sValidator('json', Schema.toStandardSchemaV1(WebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhook/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
          tenantId: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhook/search',
    sValidator('json', Schema.toStandardSchemaV1(WebhookSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhook/:webhookId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/webhook/:webhookId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhook/:webhookId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhook/:webhookId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/webhook/:webhookId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
