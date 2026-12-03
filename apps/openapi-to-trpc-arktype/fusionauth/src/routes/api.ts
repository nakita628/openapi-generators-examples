import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  APIKeyRequestSchema,
  APIKeyResponseSchema,
  APIKeySchema,
  ActionDataSchema,
  ActionRequestSchema,
  ActionResponseSchema,
  ApplicationOAuthScopeResponseSchema,
  ApplicationOAuthScopeSchema,
  ApplicationRequestSchema,
  ApplicationResponseSchema,
  ApplicationRoleSchema,
  ApplicationSchema,
  ApplicationSearchRequestSchema,
  ApplicationSearchResponseSchema,
  AuditLogRequestSchema,
  AuditLogResponseSchema,
  AuditLogSearchRequestSchema,
  AuditLogSearchResponseSchema,
  BaseConnectorConfigurationSchema,
  BaseMessengerConfigurationSchema,
  ChangePasswordRequestSchema,
  ChangePasswordResponseSchema,
  CimdClientRegistrationResponseSchema,
  CimdClientRegistrationSearchRequestSchema,
  CimdClientRegistrationSearchResponseSchema,
  CimdDomainOAuthScopeResponseSchema,
  CimdDomainOAuthScopeSchema,
  CimdDomainRequestSchema,
  CimdDomainResponseSchema,
  CimdDomainSchema,
  CimdDomainSearchRequestSchema,
  CimdDomainSearchResponseSchema,
  ConnectorRequestSchema,
  ConnectorResponseSchema,
  ConsentRequestSchema,
  ConsentResponseSchema,
  ConsentSchema,
  ConsentSearchRequestSchema,
  ConsentSearchResponseSchema,
  DailyActiveUserReportResponseSchema,
  EmailAddressSchema,
  EmailTemplateRequestSchema,
  EmailTemplateResponseSchema,
  EmailTemplateSchema,
  EmailTemplateSearchRequestSchema,
  EmailTemplateSearchResponseSchema,
  EntityGrantResponseSchema,
  EntityGrantSchema,
  EntityGrantSearchRequestSchema,
  EntityGrantSearchResponseSchema,
  EntityRequestSchema,
  EntityResponseSchema,
  EntitySchema,
  EntitySearchRequestSchema,
  EntitySearchResponseSchema,
  EntityTypePermissionSchema,
  EntityTypeRequestSchema,
  EntityTypeResponseSchema,
  EntityTypeSchema,
  EntityTypeSearchRequestSchema,
  EntityTypeSearchResponseSchema,
  EventInfoSchema,
  EventLogResponseSchema,
  EventLogSearchRequestSchema,
  EventLogSearchResponseSchema,
  FamilyEmailRequestSchema,
  FamilyMemberSchema,
  FamilyRequestSchema,
  FamilyResponseSchema,
  ForgotPasswordRequestSchema,
  ForgotPasswordResponseSchema,
  FormFieldRequestSchema,
  FormFieldResponseSchema,
  FormFieldSchema,
  FormRequestSchema,
  FormResponseSchema,
  FormSchema,
  GroupMemberSearchRequestSchema,
  GroupMemberSearchResponseSchema,
  GroupRequestSchema,
  GroupResponseSchema,
  GroupSchema,
  GroupSearchRequestSchema,
  GroupSearchResponseSchema,
  IPAccessControlListRequestSchema,
  IPAccessControlListResponseSchema,
  IPAccessControlListSchema,
  IPAccessControlListSearchRequestSchema,
  IPAccessControlListSearchResponseSchema,
  IdentityProviderConnectionTestRequestSchema,
  IdentityProviderConnectionTestResponseSchema,
  IdentityProviderFieldSchema,
  IdentityProviderLinkRequestSchema,
  IdentityProviderLinkResponseSchema,
  IdentityProviderLoginRequestSchema,
  IdentityProviderPendingLinkResponseSchema,
  IdentityProviderRequestSchema,
  IdentityProviderResponseSchema,
  IdentityProviderSearchRequestSchema,
  IdentityProviderSearchResponseSchema,
  IdentityProviderStartLoginRequestSchema,
  IdentityProviderStartLoginResponseSchema,
  ImportRequestSchema,
  IntegrationRequestSchema,
  IntegrationResponseSchema,
  IssueResponseSchema,
  JWTRefreshResponseSchema,
  JWTVendRequestSchema,
  JWTVendResponseSchema,
  KeyRequestSchema,
  KeyResponseSchema,
  KeySchema,
  KeySearchRequestSchema,
  KeySearchResponseSchema,
  LambdaRequestSchema,
  LambdaResponseSchema,
  LambdaSchema,
  LambdaSearchRequestSchema,
  LambdaSearchResponseSchema,
  LocaleSchema,
  LoginPingRequestSchema,
  LoginRecordSearchRequestSchema,
  LoginRecordSearchResponseSchema,
  LoginReportResponseSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  LookupResponseSchema,
  MemberDeleteRequestSchema,
  MemberRequestSchema,
  MemberResponseSchema,
  MessageTemplateRequestSchema,
  MessageTemplateResponseSchema,
  MessageTemplateSchema,
  MessageTypeSchema,
  MessengerRequestSchema,
  MessengerResponseSchema,
  MonthlyActiveUserReportResponseSchema,
  OAuthConfigurationResponseSchema,
  PasswordTypeSchema,
  PasswordValidationRulesResponseSchema,
  PasswordlessLoginRequestSchema,
  PasswordlessSendRequestSchema,
  PasswordlessStartRequestSchema,
  PasswordlessStartResponseSchema,
  PendingResponseSchema,
  PreviewMessageTemplateRequestSchema,
  PreviewMessageTemplateResponseSchema,
  PreviewRequestSchema,
  PreviewResponseSchema,
  PublicKeyResponseSchema,
  ReactorMetricsResponseSchema,
  ReactorRequestSchema,
  ReactorResponseSchema,
  RecentLoginResponseSchema,
  RefreshRequestSchema,
  RefreshTokenImportRequestSchema,
  RefreshTokenResponseSchema,
  RegistrationReportResponseSchema,
  RegistrationRequestSchema,
  RegistrationResponseSchema,
  ReindexRequestSchema,
  SearchRequestSchema,
  SearchResponseSchema,
  SecretResponseSchema,
  SendResponseSchema,
  SendSetPasswordIdentityTypeSchema,
  StatusResponseSchema,
  SystemConfigurationRequestSchema,
  SystemConfigurationResponseSchema,
  TenantManagerConfigurationRequestSchema,
  TenantManagerConfigurationResponseSchema,
  TenantManagerIdentityProviderTypeConfigurationResponseSchema,
  TenantManagerIdentityProviderTypeConfigurationSchema,
  TenantRequestSchema,
  TenantResponseSchema,
  TenantSchema,
  TenantSearchRequestSchema,
  TenantSearchResponseSchema,
  ThemeRequestSchema,
  ThemeResponseSchema,
  ThemeSchema,
  ThemeSearchRequestSchema,
  ThemeSearchResponseSchema,
  TotalsReportResponseSchema,
  TwoFactorLoginRequestSchema,
  TwoFactorRecoveryCodeResponseSchema,
  TwoFactorResponseSchema,
  TwoFactorSendRequestSchema,
  TwoFactorStartRequestSchema,
  TwoFactorStartResponseSchema,
  TwoFactorStatusRequestSchema,
  TwoFactorStatusResponseSchema,
  UserActionReasonRequestSchema,
  UserActionReasonResponseSchema,
  UserActionReasonSchema,
  UserActionRequestSchema,
  UserActionResponseSchema,
  UserActionSchema,
  UserCommentRequestSchema,
  UserCommentResponseSchema,
  UserCommentSearchRequestSchema,
  UserCommentSearchResponseSchema,
  UserConsentRequestSchema,
  UserConsentResponseSchema,
  UserConsentSchema,
  UserDeleteResponseSchema,
  UserRegistrationSchema,
  UserRequestSchema,
  UserResponseSchema,
  UserSchema,
  ValidateResponseSchema,
  VerifyCompleteRequestSchema,
  VerifyCompleteResponseSchema,
  VerifyEmailRequestSchema,
  VerifyEmailResponseSchema,
  VerifyRegistrationRequestSchema,
  VerifyRegistrationResponseSchema,
  VerifyRequestSchema,
  VerifySendRequestSchema,
  VerifyStartRequestSchema,
  VerifyStartResponseSchema,
  VersionResponseSchema,
  WebAuthnAssertResponseSchema,
  WebAuthnCredentialImportRequestSchema,
  WebAuthnCredentialResponseSchema,
  WebAuthnLoginRequestSchema,
  WebAuthnRegisterCompleteRequestSchema,
  WebAuthnRegisterCompleteResponseSchema,
  WebAuthnRegisterStartRequestSchema,
  WebAuthnRegisterStartResponseSchema,
  WebAuthnStartRequestSchema,
  WebAuthnStartResponseSchema,
  WebhookAttemptLogResponseSchema,
  WebhookEventLogResponseSchema,
  WebhookEventLogSearchRequestSchema,
  WebhookEventLogSearchResponseSchema,
  WebhookRequestSchema,
  WebhookResponseSchema,
  WebhookSchema,
  WebhookSearchRequestSchema,
  WebhookSearchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiApiKey: t.procedure
    .input(APIKeyRequestSchema)
    .output(APIKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApiKeyKeyId: t.procedure
    .input(type({ keyId: 'string' }))
    .output(APIKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiApiKeyKeyId: t.procedure
    .input(type({ keyId: 'string', 'apiKey?': APIKeySchema, 'sourceKeyId?': 'string.uuid' }))
    .output(APIKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApiKeyKeyId: t.procedure
    .input(type({ keyId: 'string', 'apiKey?': APIKeySchema, 'sourceKeyId?': 'string.uuid' }))
    .output(APIKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApiKeyKeyId: t.procedure.input(type({ keyId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiApiKeyKeyId: t.procedure
    .input(type({ keyId: 'string', 'apiKey?': APIKeySchema, 'sourceKeyId?': 'string.uuid' }))
    .output(APIKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApplication: t.procedure
    .input(type({ 'inactive?': 'string' }))
    .output(ApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplication: t.procedure
    .input(ApplicationRequestSchema)
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationSearch: t.procedure
    .input(ApplicationSearchRequestSchema)
    .output(ApplicationSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApplicationApplicationId: t.procedure
    .input(type({ applicationId: 'string' }))
    .output(ApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiApplicationApplicationId: t.procedure
    .input(
      type({
        applicationId: 'string',
        'reactivate?': 'string',
        'application?': ApplicationSchema,
        'role?': ApplicationRoleSchema,
        'sourceApplicationId?': 'string.uuid',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationId: t.procedure
    .input(
      type({
        applicationId: 'string',
        'application?': ApplicationSchema,
        'role?': ApplicationRoleSchema,
        'sourceApplicationId?': 'string.uuid',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApplicationApplicationId: t.procedure
    .input(type({ 'hardDelete?': 'string', applicationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiApplicationApplicationId: t.procedure
    .input(
      type({
        applicationId: 'string',
        'application?': ApplicationSchema,
        'role?': ApplicationRoleSchema,
        'sourceApplicationId?': 'string.uuid',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApplicationApplicationIdOauthConfiguration: t.procedure
    .input(type({ applicationId: 'string' }))
    .output(OAuthConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationIdRole: t.procedure
    .input(
      type({
        applicationId: 'string',
        'application?': ApplicationSchema,
        'role?': ApplicationRoleSchema,
        'sourceApplicationId?': 'string.uuid',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiApplicationApplicationIdRoleRoleId: t.procedure
    .input(
      type({
        applicationId: 'string',
        roleId: 'string',
        'application?': ApplicationSchema,
        'role?': ApplicationRoleSchema,
        'sourceApplicationId?': 'string.uuid',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationIdRoleRoleId: t.procedure
    .input(
      type({
        applicationId: 'string',
        roleId: 'string',
        'application?': ApplicationSchema,
        'role?': ApplicationRoleSchema,
        'sourceApplicationId?': 'string.uuid',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApplicationApplicationIdRoleRoleId: t.procedure
    .input(type({ applicationId: 'string', roleId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiApplicationApplicationIdRoleRoleId: t.procedure
    .input(
      type({
        applicationId: 'string',
        roleId: 'string',
        'application?': ApplicationSchema,
        'role?': ApplicationRoleSchema,
        'sourceApplicationId?': 'string.uuid',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationIdScope: t.procedure
    .input(type({ applicationId: 'string', 'scope?': ApplicationOAuthScopeSchema }))
    .output(ApplicationOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(type({ applicationId: 'string', scopeId: 'string' }))
    .output(ApplicationOAuthScopeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(
      type({ applicationId: 'string', scopeId: 'string', 'scope?': ApplicationOAuthScopeSchema }),
    )
    .output(ApplicationOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(
      type({ applicationId: 'string', scopeId: 'string', 'scope?': ApplicationOAuthScopeSchema }),
    )
    .output(ApplicationOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(type({ applicationId: 'string', scopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(
      type({ applicationId: 'string', scopeId: 'string', 'scope?': ApplicationOAuthScopeSchema }),
    )
    .output(ApplicationOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCimdDomain: t.procedure.output(CimdDomainResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCimdDomain: t.procedure
    .input(CimdDomainRequestSchema)
    .output(CimdDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdDomainSearch: t.procedure
    .input(CimdDomainSearchRequestSchema)
    .output(CimdDomainSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCimdDomainDomainId: t.procedure
    .input(type({ domainId: 'string' }))
    .output(CimdDomainResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCimdDomainDomainId: t.procedure
    .input(type({ domainId: 'string', 'domain?': CimdDomainSchema }))
    .output(CimdDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdDomainDomainId: t.procedure
    .input(type({ domainId: 'string', 'domain?': CimdDomainSchema }))
    .output(CimdDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCimdDomainDomainId: t.procedure.input(type({ domainId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiCimdDomainDomainId: t.procedure
    .input(type({ domainId: 'string', 'domain?': CimdDomainSchema }))
    .output(CimdDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdDomainDomainIdScope: t.procedure
    .input(type({ domainId: 'string', 'scope?': CimdDomainOAuthScopeSchema }))
    .output(CimdDomainOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(type({ domainId: 'string', scopeId: 'string' }))
    .output(CimdDomainOAuthScopeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(type({ domainId: 'string', scopeId: 'string', 'scope?': CimdDomainOAuthScopeSchema }))
    .output(CimdDomainOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(type({ domainId: 'string', scopeId: 'string', 'scope?': CimdDomainOAuthScopeSchema }))
    .output(CimdDomainOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(type({ domainId: 'string', scopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(type({ domainId: 'string', scopeId: 'string', 'scope?': CimdDomainOAuthScopeSchema }))
    .output(CimdDomainOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdRegistrationSearch: t.procedure
    .input(CimdClientRegistrationSearchRequestSchema)
    .output(CimdClientRegistrationSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCimdRegistrationRegistrationId: t.procedure
    .input(type({ registrationId: 'string' }))
    .output(CimdClientRegistrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCimdRegistrationRegistrationId: t.procedure
    .input(type({ registrationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnector: t.procedure.output(ConnectorResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiConnector: t.procedure
    .input(ConnectorRequestSchema)
    .output(ConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnectorConnectorId: t.procedure
    .input(type({ connectorId: 'string' }))
    .output(ConnectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiConnectorConnectorId: t.procedure
    .input(type({ connectorId: 'string', 'connector?': BaseConnectorConfigurationSchema }))
    .output(ConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConnectorConnectorId: t.procedure
    .input(type({ connectorId: 'string', 'connector?': BaseConnectorConfigurationSchema }))
    .output(ConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiConnectorConnectorId: t.procedure.input(type({ connectorId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiConnectorConnectorId: t.procedure
    .input(type({ connectorId: 'string', 'connector?': BaseConnectorConfigurationSchema }))
    .output(ConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsent: t.procedure.output(ConsentResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiConsent: t.procedure
    .input(ConsentRequestSchema)
    .output(ConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentSearch: t.procedure
    .input(
      type({
        'name?': 'string',
        'numberOfResults?': 'string',
        'orderBy?': 'string',
        'startRow?': 'string',
      }),
    )
    .output(ConsentSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentSearch: t.procedure
    .input(ConsentSearchRequestSchema)
    .output(ConsentSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentConsentId: t.procedure
    .input(type({ consentId: 'string' }))
    .output(ConsentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiConsentConsentId: t.procedure
    .input(type({ consentId: 'string', 'consent?': ConsentSchema }))
    .output(ConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentConsentId: t.procedure
    .input(type({ consentId: 'string', 'consent?': ConsentSchema }))
    .output(ConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiConsentConsentId: t.procedure.input(type({ consentId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiConsentConsentId: t.procedure
    .input(type({ consentId: 'string', 'consent?': ConsentSchema }))
    .output(ConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailSendEmailTemplateId: t.procedure
    .input(
      type({
        emailTemplateId: 'string',
        'applicationId?': 'string.uuid',
        'bccAddresses?': 'string[]',
        'ccAddresses?': 'string[]',
        'preferredLanguages?': type(LocaleSchema).array(),
        'requestData?': type({ '[string]': type({}) }),
        'toAddresses?': type(EmailAddressSchema).array(),
        'userIds?': 'string.uuid[]',
      }),
    )
    .output(SendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmailTemplate: t.procedure.output(EmailTemplateResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiEmailTemplate: t.procedure
    .input(EmailTemplateRequestSchema)
    .output(EmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailTemplatePreview: t.procedure
    .input(PreviewRequestSchema)
    .output(PreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailTemplateSearch: t.procedure
    .input(EmailTemplateSearchRequestSchema)
    .output(EmailTemplateSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmailTemplateEmailTemplateId: t.procedure
    .input(type({ emailTemplateId: 'string' }))
    .output(EmailTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEmailTemplateEmailTemplateId: t.procedure
    .input(type({ emailTemplateId: 'string', 'emailTemplate?': EmailTemplateSchema }))
    .output(EmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailTemplateEmailTemplateId: t.procedure
    .input(type({ emailTemplateId: 'string', 'emailTemplate?': EmailTemplateSchema }))
    .output(EmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEmailTemplateEmailTemplateId: t.procedure
    .input(type({ emailTemplateId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEmailTemplateEmailTemplateId: t.procedure
    .input(type({ emailTemplateId: 'string', 'emailTemplate?': EmailTemplateSchema }))
    .output(EmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntity: t.procedure
    .input(EntityRequestSchema)
    .output(EntityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityGrantSearch: t.procedure
    .input(
      type({
        'entityId?': 'string',
        'name?': 'string',
        'userId?': 'string',
        'numberOfResults?': 'string',
        'orderBy?': 'string',
        'startRow?': 'string',
      }),
    )
    .output(EntityGrantSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityGrantSearch: t.procedure
    .input(EntityGrantSearchRequestSchema)
    .output(EntityGrantSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntitySearch: t.procedure
    .input(type({ 'ids?': 'string' }))
    .output(EntitySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEntitySearch: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiEntitySearch: t.procedure
    .input(EntitySearchRequestSchema)
    .output(EntitySearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityType: t.procedure.output(EntityTypeResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiEntityType: t.procedure
    .input(EntityTypeRequestSchema)
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityTypeSearch: t.procedure
    .input(
      type({
        'name?': 'string',
        'numberOfResults?': 'string',
        'orderBy?': 'string',
        'startRow?': 'string',
      }),
    )
    .output(EntityTypeSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityTypeSearch: t.procedure
    .input(EntityTypeSearchRequestSchema)
    .output(EntityTypeSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityTypeEntityTypeId: t.procedure
    .input(type({ entityTypeId: 'string' }))
    .output(EntityTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEntityTypeEntityTypeId: t.procedure
    .input(
      type({
        entityTypeId: 'string',
        'entityType?': EntityTypeSchema,
        'permission?': EntityTypePermissionSchema,
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityTypeEntityTypeId: t.procedure
    .input(
      type({
        entityTypeId: 'string',
        'entityType?': EntityTypeSchema,
        'permission?': EntityTypePermissionSchema,
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEntityTypeEntityTypeId: t.procedure
    .input(type({ entityTypeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEntityTypeEntityTypeId: t.procedure
    .input(
      type({
        entityTypeId: 'string',
        'entityType?': EntityTypeSchema,
        'permission?': EntityTypePermissionSchema,
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityTypeEntityTypeIdPermission: t.procedure
    .input(
      type({
        entityTypeId: 'string',
        'entityType?': EntityTypeSchema,
        'permission?': EntityTypePermissionSchema,
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEntityTypeEntityTypeIdPermissionPermissionId: t.procedure
    .input(
      type({
        entityTypeId: 'string',
        permissionId: 'string',
        'entityType?': EntityTypeSchema,
        'permission?': EntityTypePermissionSchema,
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityTypeEntityTypeIdPermissionPermissionId: t.procedure
    .input(
      type({
        entityTypeId: 'string',
        permissionId: 'string',
        'entityType?': EntityTypeSchema,
        'permission?': EntityTypePermissionSchema,
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEntityTypeEntityTypeIdPermissionPermissionId: t.procedure
    .input(type({ entityTypeId: 'string', permissionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEntityTypeEntityTypeIdPermissionPermissionId: t.procedure
    .input(
      type({
        entityTypeId: 'string',
        permissionId: 'string',
        'entityType?': EntityTypeSchema,
        'permission?': EntityTypePermissionSchema,
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityEntityId: t.procedure
    .input(type({ entityId: 'string' }))
    .output(EntityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEntityEntityId: t.procedure
    .input(type({ entityId: 'string', 'entity?': EntitySchema }))
    .output(EntityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityEntityId: t.procedure
    .input(type({ entityId: 'string', 'entity?': EntitySchema }))
    .output(EntityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEntityEntityId: t.procedure.input(type({ entityId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiEntityEntityId: t.procedure
    .input(type({ entityId: 'string', 'entity?': EntitySchema }))
    .output(EntityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityEntityIdGrant: t.procedure
    .input(type({ 'recipientEntityId?': 'string', 'userId?': 'string', entityId: 'string' }))
    .output(EntityGrantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityEntityIdGrant: t.procedure
    .input(type({ entityId: 'string', 'grant?': EntityGrantSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEntityEntityIdGrant: t.procedure
    .input(type({ 'recipientEntityId?': 'string', 'userId?': 'string', entityId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiForm: t.procedure.output(FormResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiForm: t.procedure
    .input(FormRequestSchema)
    .output(FormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFormField: t.procedure.output(FormFieldResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFormField: t.procedure
    .input(FormFieldRequestSchema)
    .output(FormFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFormFieldFieldId: t.procedure
    .input(type({ fieldId: 'string' }))
    .output(FormFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFormFieldFieldId: t.procedure
    .input(
      type({
        fieldId: 'string',
        'field?': FormFieldSchema,
        'fields?': type(FormFieldSchema).array(),
      }),
    )
    .output(FormFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFormFieldFieldId: t.procedure
    .input(
      type({
        fieldId: 'string',
        'field?': FormFieldSchema,
        'fields?': type(FormFieldSchema).array(),
      }),
    )
    .output(FormFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFormFieldFieldId: t.procedure.input(type({ fieldId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiFormFieldFieldId: t.procedure
    .input(
      type({
        fieldId: 'string',
        'field?': FormFieldSchema,
        'fields?': type(FormFieldSchema).array(),
      }),
    )
    .output(FormFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFormFormId: t.procedure
    .input(type({ formId: 'string' }))
    .output(FormResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFormFormId: t.procedure
    .input(type({ formId: 'string', 'form?': FormSchema }))
    .output(FormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFormFormId: t.procedure
    .input(type({ formId: 'string', 'form?': FormSchema }))
    .output(FormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFormFormId: t.procedure.input(type({ formId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiFormFormId: t.procedure
    .input(type({ formId: 'string', 'form?': FormSchema }))
    .output(FormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroup: t.procedure.output(GroupResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiGroup: t.procedure
    .input(GroupRequestSchema)
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupMember: t.procedure
    .input(MemberRequestSchema)
    .output(MemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupMember: t.procedure
    .input(MemberRequestSchema)
    .output(MemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupMember: t.procedure.input(MemberDeleteRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiGroupMemberSearch: t.procedure
    .input(GroupMemberSearchRequestSchema)
    .output(GroupMemberSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupSearch: t.procedure
    .input(GroupSearchRequestSchema)
    .output(GroupSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupGroupId: t.procedure
    .input(type({ groupId: 'string' }))
    .output(GroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupGroupId: t.procedure
    .input(type({ groupId: 'string', 'group?': GroupSchema, 'roleIds?': 'string.uuid[]' }))
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupGroupId: t.procedure
    .input(type({ groupId: 'string', 'group?': GroupSchema, 'roleIds?': 'string.uuid[]' }))
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupGroupId: t.procedure.input(type({ groupId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiGroupGroupId: t.procedure
    .input(type({ groupId: 'string', 'group?': GroupSchema, 'roleIds?': 'string.uuid[]' }))
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealth: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiIdentityProvider: t.procedure
    .input(type({ 'type?': 'string' }))
    .output(IdentityProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProvider: t.procedure
    .input(IdentityProviderRequestSchema)
    .output(IdentityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderLink: t.procedure
    .input(
      type({
        'identityProviderId?': 'string',
        'userId?': 'string',
        'identityProviderUserId?': 'string',
      }),
    )
    .output(IdentityProviderLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderLink: t.procedure
    .input(IdentityProviderLinkRequestSchema)
    .output(IdentityProviderLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIdentityProviderLink: t.procedure
    .input(
      type({
        'identityProviderId?': 'string',
        'identityProviderUserId?': 'string',
        'userId?': 'string',
      }),
    )
    .output(IdentityProviderLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderLinkPendingPendingLinkId: t.procedure
    .input(type({ 'userId?': 'string', pendingLinkId: 'string' }))
    .output(IdentityProviderPendingLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderLogin: t.procedure
    .input(IdentityProviderLoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderLookup: t.procedure
    .input(type({ 'domain?': 'string', 'tenantId?': 'string' }))
    .output(LookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderSearch: t.procedure
    .input(
      type({
        'applicationId?': 'string',
        'name?': 'string',
        'numberOfResults?': 'string',
        'orderBy?': 'string',
        'startRow?': 'string',
        'tenantId?': 'string',
        'type?': 'string',
      }),
    )
    .output(IdentityProviderSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderSearch: t.procedure
    .input(IdentityProviderSearchRequestSchema)
    .output(IdentityProviderSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderStart: t.procedure
    .input(IdentityProviderStartLoginRequestSchema)
    .output(IdentityProviderStartLoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderTest: t.procedure
    .input(type({ 'connectionTestId?': 'string' }))
    .output(IdentityProviderConnectionTestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderTest: t.procedure
    .input(IdentityProviderConnectionTestRequestSchema)
    .output(IdentityProviderConnectionTestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderIdentityProviderId: t.procedure
    .input(type({ identityProviderId: 'string' }))
    .output(IdentityProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIdentityProviderIdentityProviderId: t.procedure
    .input(type({ identityProviderId: 'string', 'identityProvider?': IdentityProviderFieldSchema }))
    .output(IdentityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderIdentityProviderId: t.procedure
    .input(type({ identityProviderId: 'string', 'identityProvider?': IdentityProviderFieldSchema }))
    .output(IdentityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIdentityProviderIdentityProviderId: t.procedure
    .input(type({ identityProviderId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIdentityProviderIdentityProviderId: t.procedure
    .input(type({ identityProviderId: 'string', 'identityProvider?': IdentityProviderFieldSchema }))
    .output(IdentityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityVerify: t.procedure.input(VerifyRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiIdentityVerifyComplete: t.procedure
    .input(VerifyCompleteRequestSchema)
    .output(VerifyCompleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityVerifySend: t.procedure.input(VerifySendRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiIdentityVerifyStart: t.procedure
    .input(VerifyStartRequestSchema)
    .output(VerifyStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIntegration: t.procedure.output(IntegrationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiIntegration: t.procedure
    .input(IntegrationRequestSchema)
    .output(IntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIntegration: t.procedure
    .input(IntegrationRequestSchema)
    .output(IntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIpAcl: t.procedure
    .input(IPAccessControlListRequestSchema)
    .output(IPAccessControlListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIpAclSearch: t.procedure
    .input(
      type({
        'name?': 'string',
        'numberOfResults?': 'string',
        'orderBy?': 'string',
        'startRow?': 'string',
      }),
    )
    .output(IPAccessControlListSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIpAclSearch: t.procedure
    .input(IPAccessControlListSearchRequestSchema)
    .output(IPAccessControlListSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIpAclAccessControlListId: t.procedure
    .input(
      type({ accessControlListId: 'string', 'ipAccessControlList?': IPAccessControlListSchema }),
    )
    .output(IPAccessControlListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIpAclAccessControlListId: t.procedure
    .input(
      type({ accessControlListId: 'string', 'ipAccessControlList?': IPAccessControlListSchema }),
    )
    .output(IPAccessControlListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIpAclAccessControlListId: t.procedure
    .input(
      type({ accessControlListId: 'string', 'ipAccessControlList?': IPAccessControlListSchema }),
    )
    .output(IPAccessControlListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIpAclIpAccessControlListId: t.procedure
    .input(type({ ipAccessControlListId: 'string' }))
    .output(IPAccessControlListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIpAclIpAccessControlListId: t.procedure
    .input(type({ ipAccessControlListId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJwtIssue: t.procedure
    .input(type({ 'applicationId?': 'string', 'refreshToken?': 'string' }))
    .output(IssueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJwtPublicKey: t.procedure
    .input(type({ 'applicationId?': 'string', 'kid?': 'string' }))
    .output(PublicKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJwtReconcile: t.procedure
    .input(IdentityProviderLoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJwtRefresh: t.procedure
    .input(type({ 'userId?': 'string' }))
    .output(RefreshTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJwtRefresh: t.procedure
    .input(RefreshRequestSchema)
    .output(JWTRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJwtRefresh: t.procedure
    .input(
      type({
        'userId?': 'string',
        'applicationId?': 'string',
        'token?': 'string',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJwtRefreshTokenId: t.procedure
    .input(type({ tokenId: 'string' }))
    .output(RefreshTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJwtRefreshTokenId: t.procedure.input(type({ tokenId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiJwtValidate: t.procedure.output(ValidateResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiJwtVend: t.procedure
    .input(JWTVendRequestSchema)
    .output(JWTVendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKey: t.procedure.output(KeyResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiKeyGenerate: t.procedure
    .input(KeyRequestSchema)
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyGenerateKeyId: t.procedure
    .input(type({ keyId: 'string', 'key?': KeySchema }))
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyImport: t.procedure
    .input(KeyRequestSchema)
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyImportKeyId: t.procedure
    .input(type({ keyId: 'string', 'key?': KeySchema }))
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeySearch: t.procedure
    .input(
      type({
        'algorithm?': 'string',
        'name?': 'string',
        'numberOfResults?': 'string',
        'orderBy?': 'string',
        'startRow?': 'string',
        'type?': 'string',
      }),
    )
    .output(KeySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeySearch: t.procedure
    .input(KeySearchRequestSchema)
    .output(KeySearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyKeyId: t.procedure
    .input(type({ keyId: 'string' }))
    .output(KeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiKeyKeyId: t.procedure
    .input(type({ keyId: 'string', 'key?': KeySchema }))
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeyKeyId: t.procedure.input(type({ keyId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLambda: t.procedure
    .input(type({ 'type?': 'string' }))
    .output(LambdaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambda: t.procedure
    .input(LambdaRequestSchema)
    .output(LambdaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambdaSearch: t.procedure
    .input(LambdaSearchRequestSchema)
    .output(LambdaSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaLambdaId: t.procedure
    .input(type({ lambdaId: 'string' }))
    .output(LambdaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLambdaLambdaId: t.procedure
    .input(type({ lambdaId: 'string', 'lambda?': LambdaSchema }))
    .output(LambdaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambdaLambdaId: t.procedure
    .input(type({ lambdaId: 'string', 'lambda?': LambdaSchema }))
    .output(LambdaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLambdaLambdaId: t.procedure.input(type({ lambdaId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiLambdaLambdaId: t.procedure
    .input(type({ lambdaId: 'string', 'lambda?': LambdaSchema }))
    .output(LambdaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogin: t.procedure
    .input(LoginPingRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogin: t.procedure
    .input(LoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLoginUserIdApplicationId: t.procedure
    .input(type({ 'ipAddress?': 'string', userId: 'string', applicationId: 'string' }))
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogout: t.procedure
    .input(type({ 'global?': 'string', 'refreshToken?': 'string', 'eventInfo?': EventInfoSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessageTemplate: t.procedure.output(MessageTemplateResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMessageTemplate: t.procedure
    .input(MessageTemplateRequestSchema)
    .output(MessageTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessageTemplatePreview: t.procedure
    .input(PreviewMessageTemplateRequestSchema)
    .output(PreviewMessageTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessageTemplateMessageTemplateId: t.procedure
    .input(type({ messageTemplateId: 'string' }))
    .output(MessageTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMessageTemplateMessageTemplateId: t.procedure
    .input(type({ messageTemplateId: 'string', 'messageTemplate?': MessageTemplateSchema }))
    .output(MessageTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessageTemplateMessageTemplateId: t.procedure
    .input(type({ messageTemplateId: 'string', 'messageTemplate?': MessageTemplateSchema }))
    .output(MessageTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMessageTemplateMessageTemplateId: t.procedure
    .input(type({ messageTemplateId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMessageTemplateMessageTemplateId: t.procedure
    .input(type({ messageTemplateId: 'string', 'messageTemplate?': MessageTemplateSchema }))
    .output(MessageTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessenger: t.procedure.output(MessengerResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMessenger: t.procedure
    .input(MessengerRequestSchema)
    .output(MessengerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessengerMessengerId: t.procedure
    .input(type({ messengerId: 'string' }))
    .output(MessengerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMessengerMessengerId: t.procedure
    .input(type({ messengerId: 'string', 'messenger?': BaseMessengerConfigurationSchema }))
    .output(MessengerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessengerMessengerId: t.procedure
    .input(type({ messengerId: 'string', 'messenger?': BaseMessengerConfigurationSchema }))
    .output(MessengerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMessengerMessengerId: t.procedure.input(type({ messengerId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiMessengerMessengerId: t.procedure
    .input(type({ messengerId: 'string', 'messenger?': BaseMessengerConfigurationSchema }))
    .output(MessengerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPasswordlessLogin: t.procedure
    .input(PasswordlessLoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPasswordlessSend: t.procedure.input(PasswordlessSendRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPasswordlessStart: t.procedure
    .input(PasswordlessStartRequestSchema)
    .output(PasswordlessStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReactor: t.procedure.output(ReactorResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiReactor: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReactor: t.procedure.input(ReactorRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiReactor: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReactorMetrics: t.procedure.output(ReactorMetricsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReportDailyActiveUser: t.procedure
    .input(type({ 'applicationId?': 'string', 'start?': 'string', 'end?': 'string' }))
    .output(DailyActiveUserReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportLogin: t.procedure
    .input(
      type({
        'applicationId?': 'string',
        'loginId?': 'string',
        'start?': 'string',
        'end?': 'string',
        'loginIdTypes?': 'string[]',
        'userId?': 'string',
      }),
    )
    .output(LoginReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportMonthlyActiveUser: t.procedure
    .input(type({ 'applicationId?': 'string', 'start?': 'string', 'end?': 'string' }))
    .output(MonthlyActiveUserReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportRegistration: t.procedure
    .input(type({ 'applicationId?': 'string', 'start?': 'string', 'end?': 'string' }))
    .output(RegistrationReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportTotals: t.procedure
    .input(type({ 'excludes?': 'string[]' }))
    .output(TotalsReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatus: t.procedure.output(StatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSystemConfiguration: t.procedure.output(SystemConfigurationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiSystemConfiguration: t.procedure
    .input(SystemConfigurationRequestSchema)
    .output(SystemConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSystemConfiguration: t.procedure
    .input(SystemConfigurationRequestSchema)
    .output(SystemConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemAuditLog: t.procedure
    .input(AuditLogRequestSchema)
    .output(AuditLogResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemAuditLogSearch: t.procedure
    .input(AuditLogSearchRequestSchema)
    .output(AuditLogSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemAuditLogAuditLogId: t.procedure
    .input(type({ auditLogId: 'string' }))
    .output(AuditLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemEventLogSearch: t.procedure
    .input(EventLogSearchRequestSchema)
    .output(EventLogSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemEventLogEventLogId: t.procedure
    .input(type({ eventLogId: 'string' }))
    .output(EventLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemLoginRecordSearch: t.procedure
    .input(LoginRecordSearchRequestSchema)
    .output(LoginRecordSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemReindex: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSystemReindex: t.procedure.input(ReindexRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSystemVersion: t.procedure.output(VersionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSystemWebhookAttemptLogWebhookAttemptLogId: t.procedure
    .input(type({ webhookAttemptLogId: 'string' }))
    .output(WebhookAttemptLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemWebhookEventLogSearch: t.procedure
    .input(WebhookEventLogSearchRequestSchema)
    .output(WebhookEventLogSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemWebhookEventLogWebhookEventLogId: t.procedure
    .input(type({ webhookEventLogId: 'string' }))
    .output(WebhookEventLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenant: t.procedure.output(TenantResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTenant: t.procedure
    .input(TenantRequestSchema)
    .output(TenantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenantManager: t.procedure.output(TenantManagerConfigurationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiTenantManager: t.procedure
    .input(TenantManagerConfigurationRequestSchema)
    .output(TenantManagerConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTenantManager: t.procedure
    .input(TenantManagerConfigurationRequestSchema)
    .output(TenantManagerConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTenantManagerIdentityProviderType: t.procedure
    .input(
      type({
        type: 'string',
        'typeConfiguration?': TenantManagerIdentityProviderTypeConfigurationSchema,
      }),
    )
    .output(TenantManagerIdentityProviderTypeConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTenantManagerIdentityProviderType: t.procedure
    .input(
      type({
        type: 'string',
        'typeConfiguration?': TenantManagerIdentityProviderTypeConfigurationSchema,
      }),
    )
    .output(TenantManagerIdentityProviderTypeConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTenantManagerIdentityProviderType: t.procedure
    .input(type({ type: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTenantManagerIdentityProviderType: t.procedure
    .input(
      type({
        type: 'string',
        'typeConfiguration?': TenantManagerIdentityProviderTypeConfigurationSchema,
      }),
    )
    .output(TenantManagerIdentityProviderTypeConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenantPasswordValidationRules: t.procedure
    .output(PasswordValidationRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenantPasswordValidationRulesTenantId: t.procedure
    .input(type({ tenantId: 'string' }))
    .output(PasswordValidationRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTenantSearch: t.procedure
    .input(TenantSearchRequestSchema)
    .output(TenantSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenantTenantId: t.procedure
    .input(type({ tenantId: 'string' }))
    .output(TenantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTenantTenantId: t.procedure
    .input(
      type({
        tenantId: 'string',
        'sourceTenantId?': 'string.uuid',
        'tenant?': TenantSchema,
        'webhookIds?': 'string.uuid[]',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(TenantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTenantTenantId: t.procedure
    .input(
      type({
        tenantId: 'string',
        'sourceTenantId?': 'string.uuid',
        'tenant?': TenantSchema,
        'webhookIds?': 'string.uuid[]',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(TenantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTenantTenantId: t.procedure
    .input(type({ tenantId: 'string', 'async?': 'string', 'eventInfo?': EventInfoSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTenantTenantId: t.procedure
    .input(
      type({
        tenantId: 'string',
        'sourceTenantId?': 'string.uuid',
        'tenant?': TenantSchema,
        'webhookIds?': 'string.uuid[]',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(TenantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTheme: t.procedure.output(ThemeResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTheme: t.procedure
    .input(ThemeRequestSchema)
    .output(ThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeSearch: t.procedure
    .input(ThemeSearchRequestSchema)
    .output(ThemeSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemeThemeId: t.procedure
    .input(type({ themeId: 'string' }))
    .output(ThemeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiThemeThemeId: t.procedure
    .input(type({ themeId: 'string', 'sourceThemeId?': 'string.uuid', 'theme?': ThemeSchema }))
    .output(ThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeThemeId: t.procedure
    .input(type({ themeId: 'string', 'sourceThemeId?': 'string.uuid', 'theme?': ThemeSchema }))
    .output(ThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiThemeThemeId: t.procedure.input(type({ themeId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiThemeThemeId: t.procedure
    .input(type({ themeId: 'string', 'sourceThemeId?': 'string.uuid', 'theme?': ThemeSchema }))
    .output(ThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTwoFactorLogin: t.procedure
    .input(TwoFactorLoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTwoFactorSecret: t.procedure.output(SecretResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTwoFactorSend: t.procedure.input(TwoFactorSendRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTwoFactorSendTwoFactorId: t.procedure
    .input(
      type({
        twoFactorId: 'string',
        'applicationId?': 'string.uuid',
        'email?': 'string',
        'messageType?': MessageTypeSchema,
        'method?': 'string',
        'methodId?': 'string',
        'mobilePhone?': 'string',
        'userId?': 'string.uuid',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTwoFactorStart: t.procedure
    .input(TwoFactorStartRequestSchema)
    .output(TwoFactorStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTwoFactorStatus: t.procedure
    .input(TwoFactorStatusRequestSchema)
    .output(TwoFactorStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTwoFactorStatusTwoFactorTrustId: t.procedure
    .input(type({ 'userId?': 'string', 'applicationId?': 'string', twoFactorTrustId: 'string' }))
    .output(TwoFactorStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUser: t.procedure
    .input(
      type({
        'verificationId?': 'string',
        'username?': 'string',
        'loginId?': 'string',
        'loginIdTypes?': 'string[]',
        'email?': 'string',
        'changePasswordId?': 'string',
      }),
    )
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUser: t.procedure
    .input(UserRequestSchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAction: t.procedure
    .input(type({ 'inactive?': 'string' }))
    .output(UserActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserAction: t.procedure
    .input(UserActionRequestSchema)
    .output(UserActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserActionReason: t.procedure.output(UserActionReasonResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserActionReason: t.procedure
    .input(UserActionReasonRequestSchema)
    .output(UserActionReasonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserActionReasonUserActionReasonId: t.procedure
    .input(type({ userActionReasonId: 'string' }))
    .output(UserActionReasonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserActionReasonUserActionReasonId: t.procedure
    .input(type({ userActionReasonId: 'string', 'userActionReason?': UserActionReasonSchema }))
    .output(UserActionReasonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserActionReasonUserActionReasonId: t.procedure
    .input(type({ userActionReasonId: 'string', 'userActionReason?': UserActionReasonSchema }))
    .output(UserActionReasonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserActionReasonUserActionReasonId: t.procedure
    .input(type({ userActionReasonId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserActionReasonUserActionReasonId: t.procedure
    .input(type({ userActionReasonId: 'string', 'userActionReason?': UserActionReasonSchema }))
    .output(UserActionReasonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserActionUserActionId: t.procedure
    .input(type({ userActionId: 'string' }))
    .output(UserActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserActionUserActionId: t.procedure
    .input(
      type({ userActionId: 'string', 'reactivate?': 'string', 'userAction?': UserActionSchema }),
    )
    .output(UserActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserActionUserActionId: t.procedure
    .input(type({ userActionId: 'string', 'userAction?': UserActionSchema }))
    .output(UserActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserActionUserActionId: t.procedure
    .input(type({ 'hardDelete?': 'string', userActionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserActionUserActionId: t.procedure
    .input(type({ userActionId: 'string', 'userAction?': UserActionSchema }))
    .output(UserActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAction: t.procedure
    .input(type({ 'userId?': 'string', 'active?': 'string', 'preventingLogin?': 'string' }))
    .output(ActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserAction: t.procedure
    .input(ActionRequestSchema)
    .output(ActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserActionActionId: t.procedure
    .input(type({ actionId: 'string' }))
    .output(ActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserActionActionId: t.procedure
    .input(
      type({
        actionId: 'string',
        'action?': ActionDataSchema,
        'broadcast?': 'boolean',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(ActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserActionActionId: t.procedure
    .input(
      type({
        actionId: 'string',
        'action?': ActionDataSchema,
        'broadcast?': 'boolean',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(ActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserBulk: t.procedure
    .input(
      type({
        'userId?': 'string',
        'dryRun?': 'string',
        'hardDelete?': 'string',
        'limit?': 'number.integer',
        'query?': 'string',
        'queryString?': 'string',
        'userIds?': 'string.uuid[]',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(UserDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserChangePassword: t.procedure
    .input(type({ 'loginId?': 'string', 'loginIdTypes?': 'string[]', 'ipAddress?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserChangePassword: t.procedure
    .input(ChangePasswordRequestSchema)
    .output(ChangePasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserChangePasswordChangePasswordId: t.procedure
    .input(type({ 'ipAddress?': 'string', changePasswordId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserChangePasswordChangePasswordId: t.procedure
    .input(
      type({
        changePasswordId: 'string',
        'applicationId?': 'string.uuid',
        'currentPassword?': 'string',
        'loginId?': 'string',
        'loginIdTypes?': 'string[]',
        'password?': 'string',
        'refreshToken?': 'string',
        'trustChallenge?': 'string',
        'trustToken?': 'string',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(ChangePasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserComment: t.procedure
    .input(UserCommentRequestSchema)
    .output(UserCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserCommentSearch: t.procedure
    .input(UserCommentSearchRequestSchema)
    .output(UserCommentSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserCommentUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(UserCommentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserConsent: t.procedure
    .input(type({ 'userId?': 'string' }))
    .output(UserConsentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserConsent: t.procedure
    .input(UserConsentRequestSchema)
    .output(UserConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserConsentUserConsentId: t.procedure
    .input(type({ userConsentId: 'string' }))
    .output(UserConsentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserConsentUserConsentId: t.procedure
    .input(type({ userConsentId: 'string', 'userConsent?': UserConsentSchema }))
    .output(UserConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserConsentUserConsentId: t.procedure
    .input(type({ userConsentId: 'string', 'userConsent?': UserConsentSchema }))
    .output(UserConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserConsentUserConsentId: t.procedure
    .input(type({ userConsentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserConsentUserConsentId: t.procedure
    .input(type({ userConsentId: 'string', 'userConsent?': UserConsentSchema }))
    .output(UserConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserFamily: t.procedure
    .input(type({ 'userId?': 'string' }))
    .output(FamilyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserFamily: t.procedure
    .input(FamilyRequestSchema)
    .output(FamilyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserFamilyPending: t.procedure
    .input(type({ 'parentEmail?': 'string' }))
    .output(PendingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserFamilyRequest: t.procedure.input(FamilyEmailRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserFamilyFamilyId: t.procedure
    .input(type({ familyId: 'string' }))
    .output(FamilyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserFamilyFamilyId: t.procedure
    .input(type({ familyId: 'string', 'familyMember?': FamilyMemberSchema }))
    .output(FamilyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserFamilyFamilyId: t.procedure
    .input(type({ familyId: 'string', 'familyMember?': FamilyMemberSchema }))
    .output(FamilyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserFamilyFamilyIdUserId: t.procedure
    .input(type({ familyId: 'string', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserForgotPassword: t.procedure
    .input(ForgotPasswordRequestSchema)
    .output(ForgotPasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserImport: t.procedure.input(ImportRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserRecentLogin: t.procedure
    .input(type({ 'userId?': 'string', 'offset?': 'string', 'limit?': 'string' }))
    .output(RecentLoginResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserRefreshTokenImport: t.procedure.input(RefreshTokenImportRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserRegistration: t.procedure
    .input(RegistrationRequestSchema)
    .output(RegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserRegistrationUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'disableDomainBlock?': 'boolean',
        'generateAuthenticationToken?': 'boolean',
        'registration?': UserRegistrationSchema,
        'sendSetPasswordEmail?': 'boolean',
        'sendSetPasswordIdentityType?': SendSetPasswordIdentityTypeSchema,
        'skipRegistrationVerification?': 'boolean',
        'skipVerification?': 'boolean',
        'user?': UserSchema,
        'verificationIds?': 'string[]',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(RegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserRegistrationUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'disableDomainBlock?': 'boolean',
        'generateAuthenticationToken?': 'boolean',
        'registration?': UserRegistrationSchema,
        'sendSetPasswordEmail?': 'boolean',
        'sendSetPasswordIdentityType?': SendSetPasswordIdentityTypeSchema,
        'skipRegistrationVerification?': 'boolean',
        'skipVerification?': 'boolean',
        'user?': UserSchema,
        'verificationIds?': 'string[]',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(RegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserRegistrationUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'disableDomainBlock?': 'boolean',
        'generateAuthenticationToken?': 'boolean',
        'registration?': UserRegistrationSchema,
        'sendSetPasswordEmail?': 'boolean',
        'sendSetPasswordIdentityType?': SendSetPasswordIdentityTypeSchema,
        'skipRegistrationVerification?': 'boolean',
        'skipVerification?': 'boolean',
        'user?': UserSchema,
        'verificationIds?': 'string[]',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(RegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserRegistrationUserIdApplicationId: t.procedure
    .input(type({ userId: 'string', applicationId: 'string' }))
    .output(RegistrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserRegistrationUserIdApplicationId: t.procedure
    .input(type({ userId: 'string', applicationId: 'string', 'eventInfo?': EventInfoSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserSearch: t.procedure
    .input(type({ 'ids?': 'string' }))
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserSearch: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserSearch: t.procedure
    .input(SearchRequestSchema)
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserTwoFactorRecoveryCodeUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(TwoFactorRecoveryCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserTwoFactorRecoveryCodeUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(TwoFactorRecoveryCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserTwoFactorUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'methodId?': 'string',
        'name?': 'string',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserTwoFactorUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'applicationId?': 'string.uuid',
        'authenticatorId?': 'string',
        'code?': 'string',
        'email?': 'string',
        'method?': 'string',
        'mobilePhone?': 'string',
        'name?': 'string',
        'secret?': 'string',
        'secretBase32Encoded?': 'string',
        'twoFactorId?': 'string',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(TwoFactorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserTwoFactorUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'methodId?': 'string',
        'code?': 'string',
        'applicationId?': 'string.uuid',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserVerifyEmail: t.procedure
    .input(type({ 'applicationId?': 'string', 'email?': 'string', 'sendVerifyEmail?': 'string' }))
    .output(VerifyEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserVerifyEmail: t.procedure.input(VerifyEmailRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiUserVerifyRegistration: t.procedure
    .input(
      type({
        'email?': 'string',
        'applicationId?': 'string',
        'sendVerifyPasswordEmail?': 'string',
      }),
    )
    .output(VerifyRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserVerifyRegistration: t.procedure.input(VerifyRegistrationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'reactivate?': 'string',
        'applicationId?': 'string.uuid',
        'currentPassword?': 'string',
        'disableDomainBlock?': 'boolean',
        'passwordFieldType?': PasswordTypeSchema,
        'sendSetPasswordEmail?': 'boolean',
        'sendSetPasswordIdentityType?': SendSetPasswordIdentityTypeSchema,
        'skipVerification?': 'boolean',
        'user?': UserSchema,
        'verificationIds?': 'string[]',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'applicationId?': 'string.uuid',
        'currentPassword?': 'string',
        'disableDomainBlock?': 'boolean',
        'passwordFieldType?': PasswordTypeSchema,
        'sendSetPasswordEmail?': 'boolean',
        'sendSetPasswordIdentityType?': SendSetPasswordIdentityTypeSchema,
        'skipVerification?': 'boolean',
        'user?': UserSchema,
        'verificationIds?': 'string[]',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserUserId: t.procedure
    .input(type({ userId: 'string', 'hardDelete?': 'string', 'eventInfo?': EventInfoSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'applicationId?': 'string.uuid',
        'currentPassword?': 'string',
        'disableDomainBlock?': 'boolean',
        'passwordFieldType?': PasswordTypeSchema,
        'sendSetPasswordEmail?': 'boolean',
        'sendSetPasswordIdentityType?': SendSetPasswordIdentityTypeSchema,
        'skipVerification?': 'boolean',
        'user?': UserSchema,
        'verificationIds?': 'string[]',
        'eventInfo?': EventInfoSchema,
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebauthn: t.procedure
    .input(type({ 'userId?': 'string' }))
    .output(WebAuthnCredentialResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebauthn: t.procedure.input(type({ 'userId?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiWebauthnAssert: t.procedure
    .input(WebAuthnLoginRequestSchema)
    .output(WebAuthnAssertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnImport: t.procedure.input(WebAuthnCredentialImportRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiWebauthnLogin: t.procedure
    .input(WebAuthnLoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnRegisterComplete: t.procedure
    .input(WebAuthnRegisterCompleteRequestSchema)
    .output(WebAuthnRegisterCompleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnRegisterStart: t.procedure
    .input(WebAuthnRegisterStartRequestSchema)
    .output(WebAuthnRegisterStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnStart: t.procedure
    .input(WebAuthnStartRequestSchema)
    .output(WebAuthnStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebauthnId: t.procedure
    .input(type({ id: 'string' }))
    .output(WebAuthnCredentialResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebauthnId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiWebhook: t.procedure.output(WebhookResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiWebhook: t.procedure
    .input(WebhookRequestSchema)
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhookSearch: t.procedure
    .input(
      type({
        'description?': 'string',
        'numberOfResults?': 'string',
        'orderBy?': 'string',
        'startRow?': 'string',
        'tenantId?': 'string',
        'url?': 'string',
      }),
    )
    .output(WebhookSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhookSearch: t.procedure
    .input(WebhookSearchRequestSchema)
    .output(WebhookSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhookWebhookId: t.procedure
    .input(type({ webhookId: 'string' }))
    .output(WebhookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiWebhookWebhookId: t.procedure
    .input(type({ webhookId: 'string', 'webhook?': WebhookSchema }))
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhookWebhookId: t.procedure
    .input(type({ webhookId: 'string', 'webhook?': WebhookSchema }))
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebhookWebhookId: t.procedure.input(type({ webhookId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiWebhookWebhookId: t.procedure
    .input(type({ webhookId: 'string', 'webhook?': WebhookSchema }))
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
