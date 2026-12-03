import { Elysia, t } from 'elysia'
import {
  APIKeySchema,
  APIKeyMetaDataSchema,
  APIKeyPermissionsSchema,
  APIKeyRequestSchema,
  APIKeyResponseSchema,
  ActionDataSchema,
  ActionRequestSchema,
  ActionResponseSchema,
  AppleApplicationConfigurationSchema,
  AppleIdentityProviderSchema,
  ApplicationSchema,
  ApplicationAccessControlConfigurationSchema,
  ApplicationEmailConfigurationSchema,
  ApplicationExternalIdentifierConfigurationSchema,
  ApplicationFormConfigurationSchema,
  ApplicationMultiFactorConfigurationSchema,
  ApplicationMultiFactorTrustPolicySchema,
  ApplicationOAuthScopeSchema,
  ApplicationOAuthScopeRequestSchema,
  ApplicationOAuthScopeResponseSchema,
  ApplicationPhoneConfigurationSchema,
  ApplicationRegistrationDeletePolicySchema,
  ApplicationRequestSchema,
  ApplicationResponseSchema,
  ApplicationRoleSchema,
  ApplicationSearchCriteriaSchema,
  ApplicationSearchRequestSchema,
  ApplicationSearchResponseSchema,
  ApplicationWebAuthnConfigurationSchema,
  ApplicationWebAuthnWorkflowConfigurationSchema,
  AttachmentSchema,
  AttestationConveyancePreferenceSchema,
  AttestationTypeSchema,
  AuditLogSchema,
  AuditLogConfigurationSchema,
  AuditLogRequestSchema,
  AuditLogResponseSchema,
  AuditLogSearchCriteriaSchema,
  AuditLogSearchRequestSchema,
  AuditLogSearchResponseSchema,
  AuthenticationTokenConfigurationSchema,
  AuthenticatorAttachmentSchema,
  AuthenticatorAttachmentPreferenceSchema,
  AuthenticatorConfigurationSchema,
  AuthenticatorSelectionCriteriaSchema,
  BaseConnectorConfigurationSchema,
  BaseEventSchema,
  BaseMessengerConfigurationSchema,
  BreachActionSchema,
  BreachMatchModeSchema,
  BreachedPasswordStatusSchema,
  BreachedPasswordTenantMetricSchema,
  CORSConfigurationSchema,
  CanonicalizationMethodSchema,
  CaptchaMethodSchema,
  CertificateInformationSchema,
  ChangePasswordReasonSchema,
  ChangePasswordRequestSchema,
  ChangePasswordResponseSchema,
  CimdClientRegistrationSchema,
  CimdClientRegistrationResourceOverrideSchema,
  CimdClientRegistrationResponseSchema,
  CimdClientRegistrationSearchCriteriaSchema,
  CimdClientRegistrationSearchRequestSchema,
  CimdClientRegistrationSearchResponseSchema,
  CimdClientRegistrationStateSchema,
  CimdDomainSchema,
  CimdDomainOAuthScopeSchema,
  CimdDomainOAuthScopeRequestSchema,
  CimdDomainOAuthScopeResponseSchema,
  CimdDomainRequestSchema,
  CimdDomainResponseSchema,
  CimdDomainSearchCriteriaSchema,
  CimdDomainSearchRequestSchema,
  CimdDomainSearchResponseSchema,
  CleanSpeakConfigurationSchema,
  ClientAuthenticationMethodSchema,
  ClientAuthenticationPolicySchema,
  ClientRiskConfigurationSchema,
  ConnectorPolicySchema,
  ConnectorRequestSchema,
  ConnectorResponseSchema,
  ConnectorTypeSchema,
  ConsentSchema,
  ConsentRequestSchema,
  ConsentResponseSchema,
  ConsentSearchCriteriaSchema,
  ConsentSearchRequestSchema,
  ConsentSearchResponseSchema,
  ConsentStatusSchema,
  ContentStatusSchema,
  CoseAlgorithmIdentifierSchema,
  CountSchema,
  CredentialPropertiesOutputSchema,
  DailyActiveUserReportResponseSchema,
  DeleteConfigurationSchema,
  DeviceInfoSchema,
  DisplayableRawLoginSchema,
  EmailSchema,
  EmailAddressSchema,
  EmailConfigurationSchema,
  EmailHeaderSchema,
  EmailPlusSchema,
  EmailSecurityTypeSchema,
  EmailTemplateSchema,
  EmailTemplateErrorsSchema,
  EmailTemplateRequestSchema,
  EmailTemplateResponseSchema,
  EmailTemplateSearchCriteriaSchema,
  EmailTemplateSearchRequestSchema,
  EmailTemplateSearchResponseSchema,
  EmailUnverifiedOptionsSchema,
  EntitySchema,
  EntityGrantSchema,
  EntityGrantRequestSchema,
  EntityGrantResponseSchema,
  EntityGrantSearchCriteriaSchema,
  EntityGrantSearchRequestSchema,
  EntityGrantSearchResponseSchema,
  EntityJWTConfigurationSchema,
  EntityRequestSchema,
  EntityResponseSchema,
  EntitySearchCriteriaSchema,
  EntitySearchRequestSchema,
  EntitySearchResponseSchema,
  EntityTypeSchema,
  EntityTypePermissionSchema,
  EntityTypeRequestSchema,
  EntityTypeResponseSchema,
  EntityTypeSearchCriteriaSchema,
  EntityTypeSearchRequestSchema,
  EntityTypeSearchResponseSchema,
  EpicGamesApplicationConfigurationSchema,
  EpicGamesIdentityProviderSchema,
  ErrorSchema,
  ErrorsSchema,
  EventConfigurationSchema,
  EventConfigurationDataSchema,
  EventInfoSchema,
  EventLogSchema,
  EventLogConfigurationSchema,
  EventLogResponseSchema,
  EventLogSearchCriteriaSchema,
  EventLogSearchRequestSchema,
  EventLogSearchResponseSchema,
  EventLogTypeSchema,
  EventRequestSchema,
  EventTypeSchema,
  ExistingUserStrategySchema,
  ExpiryUnitSchema,
  ExternalIdentifierConfigurationSchema,
  ExternalJWTApplicationConfigurationSchema,
  ExternalJWTIdentityProviderSchema,
  FacebookApplicationConfigurationSchema,
  FacebookIdentityProviderSchema,
  FailedAuthenticationActionCancelPolicySchema,
  FailedAuthenticationConfigurationSchema,
  FamilySchema,
  FamilyConfigurationSchema,
  FamilyEmailRequestSchema,
  FamilyMemberSchema,
  FamilyRequestSchema,
  FamilyResponseSchema,
  FamilyRoleSchema,
  FaviconSchema,
  ForgotPasswordRequestSchema,
  ForgotPasswordResponseSchema,
  FormSchema,
  FormControlSchema,
  FormDataTypeSchema,
  FormFieldSchema,
  FormFieldRequestSchema,
  FormFieldResponseSchema,
  FormFieldValidatorSchema,
  FormRequestSchema,
  FormResponseSchema,
  FormStepSchema,
  FormStepTypeSchema,
  FormTypeSchema,
  GoogleApplicationConfigurationSchema,
  GoogleIdentityProviderSchema,
  GoogleIdentityProviderPropertiesSchema,
  GroupSchema,
  GroupMemberSchema,
  GroupMemberSearchCriteriaSchema,
  GroupMemberSearchRequestSchema,
  GroupMemberSearchResponseSchema,
  GroupRequestSchema,
  GroupResponseSchema,
  GroupSearchCriteriaSchema,
  GroupSearchRequestSchema,
  GroupSearchResponseSchema,
  HTTPHeadersSchema,
  HTTPMethodSchema,
  HYPRApplicationConfigurationSchema,
  HYPRIdentityProviderSchema,
  HistoryItemSchema,
  IPAccessControlEntrySchema,
  IPAccessControlEntryActionSchema,
  IPAccessControlListSchema,
  IPAccessControlListRequestSchema,
  IPAccessControlListResponseSchema,
  IPAccessControlListSearchCriteriaSchema,
  IPAccessControlListSearchRequestSchema,
  IPAccessControlListSearchResponseSchema,
  IdentityProviderConnectionTestRequestSchema,
  IdentityProviderConnectionTestResponseSchema,
  IdentityProviderConnectionTestResultSchema,
  IdentityProviderDetailsSchema,
  IdentityProviderFieldSchema,
  IdentityProviderLimitUserLinkingPolicySchema,
  IdentityProviderLinkSchema,
  IdentityProviderLinkRequestSchema,
  IdentityProviderLinkResponseSchema,
  IdentityProviderLinkingStrategySchema,
  IdentityProviderLoginMethodSchema,
  IdentityProviderLoginRequestSchema,
  IdentityProviderLoginStepSchema,
  IdentityProviderOauth2ConfigurationSchema,
  IdentityProviderPendingLinkResponseSchema,
  IdentityProviderRequestSchema,
  IdentityProviderResponseSchema,
  IdentityProviderSearchCriteriaSchema,
  IdentityProviderSearchRequestSchema,
  IdentityProviderSearchResponseSchema,
  IdentityProviderStartLoginRequestSchema,
  IdentityProviderStartLoginResponseSchema,
  IdentityProviderTenantConfigurationSchema,
  IdentityProviderTypeSchema,
  IdentityTypeSchema,
  IdentityVerifiedReasonSchema,
  ImportRequestSchema,
  IntegrationRequestSchema,
  IntegrationResponseSchema,
  IntegrationsSchema,
  IssueResponseSchema,
  JWTSchema,
  JWTConfigurationSchema,
  JWTRefreshResponseSchema,
  JWTVendRequestSchema,
  JWTVendResponseSchema,
  KafkaConfigurationSchema,
  KeySchema,
  KeyAlgorithmSchema,
  KeyRequestSchema,
  KeyResponseSchema,
  KeySearchCriteriaSchema,
  KeySearchRequestSchema,
  KeySearchResponseSchema,
  KeyTypeSchema,
  LambdaSchema,
  LambdaConfigurationSchema,
  LambdaEngineTypeSchema,
  LambdaRequestSchema,
  LambdaResponseSchema,
  LambdaSearchCriteriaSchema,
  LambdaSearchRequestSchema,
  LambdaSearchResponseSchema,
  LambdaTypeSchema,
  LinkedInApplicationConfigurationSchema,
  LinkedInIdentityProviderSchema,
  LocalDateSchema,
  LocaleSchema,
  LocalizedIntegersSchema,
  LocalizedStringsSchema,
  LocationSchema,
  LogHistorySchema,
  LoginConfigurationSchema,
  LoginHintConfigurationSchema,
  LoginIdTypeSchema,
  LoginPingRequestSchema,
  LoginPreventedResponseSchema,
  LoginRecordConfigurationSchema,
  LoginRecordSearchCriteriaSchema,
  LoginRecordSearchRequestSchema,
  LoginRecordSearchResponseSchema,
  LoginReportResponseSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  LogoutBehaviorSchema,
  LogoutRequestSchema,
  LookupResponseSchema,
  MFATenantMetricSchema,
  MaximumPasswordAgeSchema,
  MemberDeleteRequestSchema,
  MemberRequestSchema,
  MemberResponseSchema,
  MessageTemplateSchema,
  MessageTemplateRequestSchema,
  MessageTemplateResponseSchema,
  MessageTypeSchema,
  MessengerRequestSchema,
  MessengerResponseSchema,
  MessengerTypeSchema,
  MetaDataSchema,
  MinimumPasswordAgeSchema,
  MonthlyActiveUserReportResponseSchema,
  MultiFactorActionSchema,
  MultiFactorAuthenticatorMethodSchema,
  MultiFactorEmailMethodSchema,
  MultiFactorEmailTemplateSchema,
  MultiFactorLoginPolicySchema,
  MultiFactorSMSMethodSchema,
  MultiFactorSMSTemplateSchema,
  MultiFactorVoiceMethodSchema,
  MultiFactorVoiceTemplateSchema,
  NintendoApplicationConfigurationSchema,
  NintendoIdentityProviderSchema,
  OAuth2ConfigurationSchema,
  OAuthApplicationRelationshipSchema,
  OAuthConfigurationResponseSchema,
  OAuthScopeConsentModeSchema,
  OAuthScopeHandlingPolicySchema,
  Oauth2AuthorizedURLValidationPolicySchema,
  ObjectStateSchema,
  OpenIdConnectApplicationConfigurationSchema,
  OpenIdConnectIdentityProviderSchema,
  PasswordBreachDetectionSchema,
  PasswordEncryptionConfigurationSchema,
  PasswordTypeSchema,
  PasswordValidationRulesSchema,
  PasswordValidationRulesResponseSchema,
  PasswordlessConfigurationSchema,
  PasswordlessLoginRequestSchema,
  PasswordlessSendRequestSchema,
  PasswordlessStartRequestSchema,
  PasswordlessStartResponseSchema,
  PasswordlessStrategySchema,
  PendingIdPLinkSchema,
  PendingResponseSchema,
  PhoneUnverifiedOptionsSchema,
  PreviewMessageTemplateRequestSchema,
  PreviewMessageTemplateResponseSchema,
  PreviewRequestSchema,
  PreviewResponseSchema,
  ProofKeyForCodeExchangePolicySchema,
  ProvidedScopePolicySchema,
  ProviderLambdaConfigurationSchema,
  PublicKeyCredentialCreationOptionsSchema,
  PublicKeyCredentialDescriptorSchema,
  PublicKeyCredentialParametersSchema,
  PublicKeyCredentialRelyingPartyEntitySchema,
  PublicKeyCredentialRequestOptionsSchema,
  PublicKeyCredentialTypeSchema,
  PublicKeyCredentialUserEntitySchema,
  PublicKeyResponseSchema,
  RateLimitedRequestConfigurationSchema,
  ReactorFeatureStatusSchema,
  ReactorMetricsSchema,
  ReactorMetricsResponseSchema,
  ReactorRequestSchema,
  ReactorResponseSchema,
  ReactorStatusSchema,
  RecentLoginResponseSchema,
  RefreshRequestSchema,
  RefreshTokenSchema,
  RefreshTokenExpirationPolicySchema,
  RefreshTokenImportRequestSchema,
  RefreshTokenOneTimeUseConfigurationSchema,
  RefreshTokenResponseSchema,
  RefreshTokenRevocationPolicySchema,
  RefreshTokenRevokeRequestSchema,
  RefreshTokenSlidingWindowConfigurationSchema,
  RefreshTokenUsagePolicySchema,
  RegistrationConfigurationSchema,
  RegistrationDeleteRequestSchema,
  RegistrationReportResponseSchema,
  RegistrationRequestSchema,
  RegistrationResponseSchema,
  RegistrationTypeSchema,
  RegistrationUnverifiedOptionsSchema,
  ReindexRequestSchema,
  RememberPreviousPasswordsSchema,
  RequirableSchema,
  ResidentKeyRequirementSchema,
  SAMLLogoutBehaviorSchema,
  SAMLv2AssertionConfigurationSchema,
  SAMLv2AssertionDecryptionConfigurationSchema,
  SAMLv2AssertionEncryptionConfigurationSchema,
  SAMLv2ConfigurationSchema,
  SAMLv2DestinationAssertionConfigurationSchema,
  SAMLv2DestinationAssertionPolicySchema,
  SAMLv2IdPInitiatedIdentityProviderSchema,
  SAMLv2IdPInitiatedLoginConfigurationSchema,
  SAMLv2IdentityProviderSchema,
  SAMLv2IdpInitiatedConfigurationSchema,
  SAMLv2LogoutSchema,
  SAMLv2SingleLogoutSchema,
  SMSMessageSchema,
  SearchRequestSchema,
  SearchResponseSchema,
  SecretResponseSchema,
  SecureGeneratorConfigurationSchema,
  SecureGeneratorTypeSchema,
  SelfServiceFormConfigurationSchema,
  SendRequestSchema,
  SendResponseSchema,
  SendSetPasswordIdentityTypeSchema,
  SimpleThemeVariablesSchema,
  SonyPSNApplicationConfigurationSchema,
  SonyPSNIdentityProviderSchema,
  SortSchema,
  SortFieldSchema,
  StatusResponseSchema,
  SteamAPIModeSchema,
  SteamApplicationConfigurationSchema,
  SteamIdentityProviderSchema,
  SystemConfigurationSchema,
  SystemConfigurationRequestSchema,
  SystemConfigurationResponseSchema,
  SystemTrustedProxyConfigurationSchema,
  SystemTrustedProxyConfigurationPolicySchema,
  TOTPAlgorithmSchema,
  TemplatesSchema,
  TenantSchema,
  TenantAccessControlConfigurationSchema,
  TenantCaptchaConfigurationSchema,
  TenantDeleteRequestSchema,
  TenantFormConfigurationSchema,
  TenantLambdaConfigurationSchema,
  TenantLoginConfigurationSchema,
  TenantManagerApplicationConfigurationSchema,
  TenantManagerConfigurationSchema,
  TenantManagerConfigurationRequestSchema,
  TenantManagerConfigurationResponseSchema,
  TenantManagerIdentityProviderTypeConfigurationSchema,
  TenantManagerIdentityProviderTypeConfigurationRequestSchema,
  TenantManagerIdentityProviderTypeConfigurationResponseSchema,
  TenantMultiFactorConfigurationSchema,
  TenantOAuth2ConfigurationSchema,
  TenantPhoneConfigurationSchema,
  TenantRateLimitConfigurationSchema,
  TenantRegistrationConfigurationSchema,
  TenantRequestSchema,
  TenantResponseSchema,
  TenantSCIMServerConfigurationSchema,
  TenantSSOConfigurationSchema,
  TenantSearchCriteriaSchema,
  TenantSearchRequestSchema,
  TenantSearchResponseSchema,
  TenantTokenExchangeConfigurationSchema,
  TenantUserDeletePolicySchema,
  TenantUsernameConfigurationSchema,
  TenantWebAuthnConfigurationSchema,
  TenantWebAuthnWorkflowConfigurationSchema,
  ThemeSchema,
  ThemeRequestSchema,
  ThemeResponseSchema,
  ThemeSearchCriteriaSchema,
  ThemeSearchRequestSchema,
  ThemeSearchResponseSchema,
  ThemeTypeSchema,
  TimeBasedDeletePolicySchema,
  TokenExchangeAuditLogConfigurationSchema,
  TokenExchangePolicyEngineSchema,
  TotalsSchema,
  TotalsReportResponseSchema,
  TransactionTypeSchema,
  TwitchApplicationConfigurationSchema,
  TwitchIdentityProviderSchema,
  TwitterApplicationConfigurationSchema,
  TwitterIdentityProviderSchema,
  TwoFactorDisableRequestSchema,
  TwoFactorLoginRequestSchema,
  TwoFactorMethodSchema,
  TwoFactorRecoveryCodeResponseSchema,
  TwoFactorRequestSchema,
  TwoFactorResponseSchema,
  TwoFactorSendRequestSchema,
  TwoFactorStartRequestSchema,
  TwoFactorStartResponseSchema,
  TwoFactorStatusRequestSchema,
  TwoFactorStatusResponseSchema,
  TwoFactorTrustSchema,
  TwoFactorUpdateRequestSchema,
  UIConfigurationSchema,
  UniqueUsernameConfigurationSchema,
  UniqueUsernameStrategySchema,
  UniversalApplicationConfigurationSchema,
  UnknownScopePolicySchema,
  UnverifiedBehaviorSchema,
  UsageDataConfigurationSchema,
  UserSchema,
  UserActionSchema,
  UserActionLogSchema,
  UserActionOptionSchema,
  UserActionReasonSchema,
  UserActionReasonRequestSchema,
  UserActionReasonResponseSchema,
  UserActionRequestSchema,
  UserActionResponseSchema,
  UserCommentSchema,
  UserCommentRequestSchema,
  UserCommentResponseSchema,
  UserCommentSearchCriteriaSchema,
  UserCommentSearchRequestSchema,
  UserCommentSearchResponseSchema,
  UserConsentSchema,
  UserConsentRequestSchema,
  UserConsentResponseSchema,
  UserDeleteRequestSchema,
  UserDeleteResponseSchema,
  UserDeleteSingleRequestSchema,
  UserIdentitySchema,
  UserRegistrationSchema,
  UserRequestSchema,
  UserResponseSchema,
  UserSearchCriteriaSchema,
  UserTwoFactorConfigurationSchema,
  UserVerificationRequirementSchema,
  UsernameModerationSchema,
  ValidateResponseSchema,
  VerificationIdSchema,
  VerificationStrategySchema,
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
  WebAuthnAuthenticatorAuthenticationResponseSchema,
  WebAuthnAuthenticatorRegistrationResponseSchema,
  WebAuthnCredentialSchema,
  WebAuthnCredentialImportRequestSchema,
  WebAuthnCredentialResponseSchema,
  WebAuthnExtensionsClientOutputsSchema,
  WebAuthnLoginRequestSchema,
  WebAuthnPublicKeyAuthenticationRequestSchema,
  WebAuthnPublicKeyRegistrationRequestSchema,
  WebAuthnRegisterCompleteRequestSchema,
  WebAuthnRegisterCompleteResponseSchema,
  WebAuthnRegisterStartRequestSchema,
  WebAuthnRegisterStartResponseSchema,
  WebAuthnRegistrationExtensionOptionsSchema,
  WebAuthnStartRequestSchema,
  WebAuthnStartResponseSchema,
  WebAuthnWorkflowSchema,
  WebhookSchema,
  WebhookAttemptLogSchema,
  WebhookAttemptLogResponseSchema,
  WebhookAttemptResultSchema,
  WebhookCallResponseSchema,
  WebhookEventLogSchema,
  WebhookEventLogConfigurationSchema,
  WebhookEventLogResponseSchema,
  WebhookEventLogSearchCriteriaSchema,
  WebhookEventLogSearchRequestSchema,
  WebhookEventLogSearchResponseSchema,
  WebhookEventResultSchema,
  WebhookRequestSchema,
  WebhookResponseSchema,
  WebhookSearchCriteriaSchema,
  WebhookSearchRequestSchema,
  WebhookSearchResponseSchema,
  WebhookSignatureConfigurationSchema,
  XMLSignatureLocationSchema,
  XboxApplicationConfigurationSchema,
  XboxIdentityProviderSchema,
  ZoneIdSchema,
  ZonedDateTimeSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    APIKey: APIKeySchema,
    APIKeyMetaData: APIKeyMetaDataSchema,
    APIKeyPermissions: APIKeyPermissionsSchema,
    APIKeyRequest: APIKeyRequestSchema,
    APIKeyResponse: APIKeyResponseSchema,
    ActionData: ActionDataSchema,
    ActionRequest: ActionRequestSchema,
    ActionResponse: ActionResponseSchema,
    AppleApplicationConfiguration: AppleApplicationConfigurationSchema,
    AppleIdentityProvider: AppleIdentityProviderSchema,
    Application: ApplicationSchema,
    ApplicationAccessControlConfiguration: ApplicationAccessControlConfigurationSchema,
    ApplicationEmailConfiguration: ApplicationEmailConfigurationSchema,
    ApplicationExternalIdentifierConfiguration: ApplicationExternalIdentifierConfigurationSchema,
    ApplicationFormConfiguration: ApplicationFormConfigurationSchema,
    ApplicationMultiFactorConfiguration: ApplicationMultiFactorConfigurationSchema,
    ApplicationMultiFactorTrustPolicy: ApplicationMultiFactorTrustPolicySchema,
    ApplicationOAuthScope: ApplicationOAuthScopeSchema,
    ApplicationOAuthScopeRequest: ApplicationOAuthScopeRequestSchema,
    ApplicationOAuthScopeResponse: ApplicationOAuthScopeResponseSchema,
    ApplicationPhoneConfiguration: ApplicationPhoneConfigurationSchema,
    ApplicationRegistrationDeletePolicy: ApplicationRegistrationDeletePolicySchema,
    ApplicationRequest: ApplicationRequestSchema,
    ApplicationResponse: ApplicationResponseSchema,
    ApplicationRole: ApplicationRoleSchema,
    ApplicationSearchCriteria: ApplicationSearchCriteriaSchema,
    ApplicationSearchRequest: ApplicationSearchRequestSchema,
    ApplicationSearchResponse: ApplicationSearchResponseSchema,
    ApplicationWebAuthnConfiguration: ApplicationWebAuthnConfigurationSchema,
    ApplicationWebAuthnWorkflowConfiguration: ApplicationWebAuthnWorkflowConfigurationSchema,
    Attachment: AttachmentSchema,
    AttestationConveyancePreference: AttestationConveyancePreferenceSchema,
    AttestationType: AttestationTypeSchema,
    AuditLog: AuditLogSchema,
    AuditLogConfiguration: AuditLogConfigurationSchema,
    AuditLogRequest: AuditLogRequestSchema,
    AuditLogResponse: AuditLogResponseSchema,
    AuditLogSearchCriteria: AuditLogSearchCriteriaSchema,
    AuditLogSearchRequest: AuditLogSearchRequestSchema,
    AuditLogSearchResponse: AuditLogSearchResponseSchema,
    AuthenticationTokenConfiguration: AuthenticationTokenConfigurationSchema,
    AuthenticatorAttachment: AuthenticatorAttachmentSchema,
    AuthenticatorAttachmentPreference: AuthenticatorAttachmentPreferenceSchema,
    AuthenticatorConfiguration: AuthenticatorConfigurationSchema,
    AuthenticatorSelectionCriteria: AuthenticatorSelectionCriteriaSchema,
    BaseConnectorConfiguration: BaseConnectorConfigurationSchema,
    BaseEvent: BaseEventSchema,
    BaseMessengerConfiguration: BaseMessengerConfigurationSchema,
    BreachAction: BreachActionSchema,
    BreachMatchMode: BreachMatchModeSchema,
    BreachedPasswordStatus: BreachedPasswordStatusSchema,
    BreachedPasswordTenantMetric: BreachedPasswordTenantMetricSchema,
    CORSConfiguration: CORSConfigurationSchema,
    CanonicalizationMethod: CanonicalizationMethodSchema,
    CaptchaMethod: CaptchaMethodSchema,
    CertificateInformation: CertificateInformationSchema,
    ChangePasswordReason: ChangePasswordReasonSchema,
    ChangePasswordRequest: ChangePasswordRequestSchema,
    ChangePasswordResponse: ChangePasswordResponseSchema,
    CimdClientRegistration: CimdClientRegistrationSchema,
    CimdClientRegistrationResourceOverride: CimdClientRegistrationResourceOverrideSchema,
    CimdClientRegistrationResponse: CimdClientRegistrationResponseSchema,
    CimdClientRegistrationSearchCriteria: CimdClientRegistrationSearchCriteriaSchema,
    CimdClientRegistrationSearchRequest: CimdClientRegistrationSearchRequestSchema,
    CimdClientRegistrationSearchResponse: CimdClientRegistrationSearchResponseSchema,
    CimdClientRegistrationState: CimdClientRegistrationStateSchema,
    CimdDomain: CimdDomainSchema,
    CimdDomainOAuthScope: CimdDomainOAuthScopeSchema,
    CimdDomainOAuthScopeRequest: CimdDomainOAuthScopeRequestSchema,
    CimdDomainOAuthScopeResponse: CimdDomainOAuthScopeResponseSchema,
    CimdDomainRequest: CimdDomainRequestSchema,
    CimdDomainResponse: CimdDomainResponseSchema,
    CimdDomainSearchCriteria: CimdDomainSearchCriteriaSchema,
    CimdDomainSearchRequest: CimdDomainSearchRequestSchema,
    CimdDomainSearchResponse: CimdDomainSearchResponseSchema,
    CleanSpeakConfiguration: CleanSpeakConfigurationSchema,
    ClientAuthenticationMethod: ClientAuthenticationMethodSchema,
    ClientAuthenticationPolicy: ClientAuthenticationPolicySchema,
    ClientRiskConfiguration: ClientRiskConfigurationSchema,
    ConnectorPolicy: ConnectorPolicySchema,
    ConnectorRequest: ConnectorRequestSchema,
    ConnectorResponse: ConnectorResponseSchema,
    ConnectorType: ConnectorTypeSchema,
    Consent: ConsentSchema,
    ConsentRequest: ConsentRequestSchema,
    ConsentResponse: ConsentResponseSchema,
    ConsentSearchCriteria: ConsentSearchCriteriaSchema,
    ConsentSearchRequest: ConsentSearchRequestSchema,
    ConsentSearchResponse: ConsentSearchResponseSchema,
    ConsentStatus: ConsentStatusSchema,
    ContentStatus: ContentStatusSchema,
    CoseAlgorithmIdentifier: CoseAlgorithmIdentifierSchema,
    Count: CountSchema,
    CredentialPropertiesOutput: CredentialPropertiesOutputSchema,
    DailyActiveUserReportResponse: DailyActiveUserReportResponseSchema,
    DeleteConfiguration: DeleteConfigurationSchema,
    DeviceInfo: DeviceInfoSchema,
    DisplayableRawLogin: DisplayableRawLoginSchema,
    Email: EmailSchema,
    EmailAddress: EmailAddressSchema,
    EmailConfiguration: EmailConfigurationSchema,
    EmailHeader: EmailHeaderSchema,
    EmailPlus: EmailPlusSchema,
    EmailSecurityType: EmailSecurityTypeSchema,
    EmailTemplate: EmailTemplateSchema,
    EmailTemplateErrors: EmailTemplateErrorsSchema,
    EmailTemplateRequest: EmailTemplateRequestSchema,
    EmailTemplateResponse: EmailTemplateResponseSchema,
    EmailTemplateSearchCriteria: EmailTemplateSearchCriteriaSchema,
    EmailTemplateSearchRequest: EmailTemplateSearchRequestSchema,
    EmailTemplateSearchResponse: EmailTemplateSearchResponseSchema,
    EmailUnverifiedOptions: EmailUnverifiedOptionsSchema,
    Entity: EntitySchema,
    EntityGrant: EntityGrantSchema,
    EntityGrantRequest: EntityGrantRequestSchema,
    EntityGrantResponse: EntityGrantResponseSchema,
    EntityGrantSearchCriteria: EntityGrantSearchCriteriaSchema,
    EntityGrantSearchRequest: EntityGrantSearchRequestSchema,
    EntityGrantSearchResponse: EntityGrantSearchResponseSchema,
    EntityJWTConfiguration: EntityJWTConfigurationSchema,
    EntityRequest: EntityRequestSchema,
    EntityResponse: EntityResponseSchema,
    EntitySearchCriteria: EntitySearchCriteriaSchema,
    EntitySearchRequest: EntitySearchRequestSchema,
    EntitySearchResponse: EntitySearchResponseSchema,
    EntityType: EntityTypeSchema,
    EntityTypePermission: EntityTypePermissionSchema,
    EntityTypeRequest: EntityTypeRequestSchema,
    EntityTypeResponse: EntityTypeResponseSchema,
    EntityTypeSearchCriteria: EntityTypeSearchCriteriaSchema,
    EntityTypeSearchRequest: EntityTypeSearchRequestSchema,
    EntityTypeSearchResponse: EntityTypeSearchResponseSchema,
    EpicGamesApplicationConfiguration: EpicGamesApplicationConfigurationSchema,
    EpicGamesIdentityProvider: EpicGamesIdentityProviderSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    EventConfiguration: EventConfigurationSchema,
    EventConfigurationData: EventConfigurationDataSchema,
    EventInfo: EventInfoSchema,
    EventLog: EventLogSchema,
    EventLogConfiguration: EventLogConfigurationSchema,
    EventLogResponse: EventLogResponseSchema,
    EventLogSearchCriteria: EventLogSearchCriteriaSchema,
    EventLogSearchRequest: EventLogSearchRequestSchema,
    EventLogSearchResponse: EventLogSearchResponseSchema,
    EventLogType: EventLogTypeSchema,
    EventRequest: EventRequestSchema,
    EventType: EventTypeSchema,
    ExistingUserStrategy: ExistingUserStrategySchema,
    ExpiryUnit: ExpiryUnitSchema,
    ExternalIdentifierConfiguration: ExternalIdentifierConfigurationSchema,
    ExternalJWTApplicationConfiguration: ExternalJWTApplicationConfigurationSchema,
    ExternalJWTIdentityProvider: ExternalJWTIdentityProviderSchema,
    FacebookApplicationConfiguration: FacebookApplicationConfigurationSchema,
    FacebookIdentityProvider: FacebookIdentityProviderSchema,
    FailedAuthenticationActionCancelPolicy: FailedAuthenticationActionCancelPolicySchema,
    FailedAuthenticationConfiguration: FailedAuthenticationConfigurationSchema,
    Family: FamilySchema,
    FamilyConfiguration: FamilyConfigurationSchema,
    FamilyEmailRequest: FamilyEmailRequestSchema,
    FamilyMember: FamilyMemberSchema,
    FamilyRequest: FamilyRequestSchema,
    FamilyResponse: FamilyResponseSchema,
    FamilyRole: FamilyRoleSchema,
    Favicon: FaviconSchema,
    ForgotPasswordRequest: ForgotPasswordRequestSchema,
    ForgotPasswordResponse: ForgotPasswordResponseSchema,
    Form: FormSchema,
    FormControl: FormControlSchema,
    FormDataType: FormDataTypeSchema,
    FormField: FormFieldSchema,
    FormFieldRequest: FormFieldRequestSchema,
    FormFieldResponse: FormFieldResponseSchema,
    FormFieldValidator: FormFieldValidatorSchema,
    FormRequest: FormRequestSchema,
    FormResponse: FormResponseSchema,
    FormStep: FormStepSchema,
    FormStepType: FormStepTypeSchema,
    FormType: FormTypeSchema,
    GoogleApplicationConfiguration: GoogleApplicationConfigurationSchema,
    GoogleIdentityProvider: GoogleIdentityProviderSchema,
    GoogleIdentityProviderProperties: GoogleIdentityProviderPropertiesSchema,
    Group: GroupSchema,
    GroupMember: GroupMemberSchema,
    GroupMemberSearchCriteria: GroupMemberSearchCriteriaSchema,
    GroupMemberSearchRequest: GroupMemberSearchRequestSchema,
    GroupMemberSearchResponse: GroupMemberSearchResponseSchema,
    GroupRequest: GroupRequestSchema,
    GroupResponse: GroupResponseSchema,
    GroupSearchCriteria: GroupSearchCriteriaSchema,
    GroupSearchRequest: GroupSearchRequestSchema,
    GroupSearchResponse: GroupSearchResponseSchema,
    HTTPHeaders: HTTPHeadersSchema,
    HTTPMethod: HTTPMethodSchema,
    HYPRApplicationConfiguration: HYPRApplicationConfigurationSchema,
    HYPRIdentityProvider: HYPRIdentityProviderSchema,
    HistoryItem: HistoryItemSchema,
    IPAccessControlEntry: IPAccessControlEntrySchema,
    IPAccessControlEntryAction: IPAccessControlEntryActionSchema,
    IPAccessControlList: IPAccessControlListSchema,
    IPAccessControlListRequest: IPAccessControlListRequestSchema,
    IPAccessControlListResponse: IPAccessControlListResponseSchema,
    IPAccessControlListSearchCriteria: IPAccessControlListSearchCriteriaSchema,
    IPAccessControlListSearchRequest: IPAccessControlListSearchRequestSchema,
    IPAccessControlListSearchResponse: IPAccessControlListSearchResponseSchema,
    IdentityProviderConnectionTestRequest: IdentityProviderConnectionTestRequestSchema,
    IdentityProviderConnectionTestResponse: IdentityProviderConnectionTestResponseSchema,
    IdentityProviderConnectionTestResult: IdentityProviderConnectionTestResultSchema,
    IdentityProviderDetails: IdentityProviderDetailsSchema,
    IdentityProviderField: IdentityProviderFieldSchema,
    IdentityProviderLimitUserLinkingPolicy: IdentityProviderLimitUserLinkingPolicySchema,
    IdentityProviderLink: IdentityProviderLinkSchema,
    IdentityProviderLinkRequest: IdentityProviderLinkRequestSchema,
    IdentityProviderLinkResponse: IdentityProviderLinkResponseSchema,
    IdentityProviderLinkingStrategy: IdentityProviderLinkingStrategySchema,
    IdentityProviderLoginMethod: IdentityProviderLoginMethodSchema,
    IdentityProviderLoginRequest: IdentityProviderLoginRequestSchema,
    IdentityProviderLoginStep: IdentityProviderLoginStepSchema,
    IdentityProviderOauth2Configuration: IdentityProviderOauth2ConfigurationSchema,
    IdentityProviderPendingLinkResponse: IdentityProviderPendingLinkResponseSchema,
    IdentityProviderRequest: IdentityProviderRequestSchema,
    IdentityProviderResponse: IdentityProviderResponseSchema,
    IdentityProviderSearchCriteria: IdentityProviderSearchCriteriaSchema,
    IdentityProviderSearchRequest: IdentityProviderSearchRequestSchema,
    IdentityProviderSearchResponse: IdentityProviderSearchResponseSchema,
    IdentityProviderStartLoginRequest: IdentityProviderStartLoginRequestSchema,
    IdentityProviderStartLoginResponse: IdentityProviderStartLoginResponseSchema,
    IdentityProviderTenantConfiguration: IdentityProviderTenantConfigurationSchema,
    IdentityProviderType: IdentityProviderTypeSchema,
    IdentityType: IdentityTypeSchema,
    IdentityVerifiedReason: IdentityVerifiedReasonSchema,
    ImportRequest: ImportRequestSchema,
    IntegrationRequest: IntegrationRequestSchema,
    IntegrationResponse: IntegrationResponseSchema,
    Integrations: IntegrationsSchema,
    IssueResponse: IssueResponseSchema,
    JWT: JWTSchema,
    JWTConfiguration: JWTConfigurationSchema,
    JWTRefreshResponse: JWTRefreshResponseSchema,
    JWTVendRequest: JWTVendRequestSchema,
    JWTVendResponse: JWTVendResponseSchema,
    KafkaConfiguration: KafkaConfigurationSchema,
    Key: KeySchema,
    KeyAlgorithm: KeyAlgorithmSchema,
    KeyRequest: KeyRequestSchema,
    KeyResponse: KeyResponseSchema,
    KeySearchCriteria: KeySearchCriteriaSchema,
    KeySearchRequest: KeySearchRequestSchema,
    KeySearchResponse: KeySearchResponseSchema,
    KeyType: KeyTypeSchema,
    Lambda: LambdaSchema,
    LambdaConfiguration: LambdaConfigurationSchema,
    LambdaEngineType: LambdaEngineTypeSchema,
    LambdaRequest: LambdaRequestSchema,
    LambdaResponse: LambdaResponseSchema,
    LambdaSearchCriteria: LambdaSearchCriteriaSchema,
    LambdaSearchRequest: LambdaSearchRequestSchema,
    LambdaSearchResponse: LambdaSearchResponseSchema,
    LambdaType: LambdaTypeSchema,
    LinkedInApplicationConfiguration: LinkedInApplicationConfigurationSchema,
    LinkedInIdentityProvider: LinkedInIdentityProviderSchema,
    LocalDate: LocalDateSchema,
    Locale: LocaleSchema,
    LocalizedIntegers: LocalizedIntegersSchema,
    LocalizedStrings: LocalizedStringsSchema,
    Location: LocationSchema,
    LogHistory: LogHistorySchema,
    LoginConfiguration: LoginConfigurationSchema,
    LoginHintConfiguration: LoginHintConfigurationSchema,
    LoginIdType: LoginIdTypeSchema,
    LoginPingRequest: LoginPingRequestSchema,
    LoginPreventedResponse: LoginPreventedResponseSchema,
    LoginRecordConfiguration: LoginRecordConfigurationSchema,
    LoginRecordSearchCriteria: LoginRecordSearchCriteriaSchema,
    LoginRecordSearchRequest: LoginRecordSearchRequestSchema,
    LoginRecordSearchResponse: LoginRecordSearchResponseSchema,
    LoginReportResponse: LoginReportResponseSchema,
    LoginRequest: LoginRequestSchema,
    LoginResponse: LoginResponseSchema,
    LogoutBehavior: LogoutBehaviorSchema,
    LogoutRequest: LogoutRequestSchema,
    LookupResponse: LookupResponseSchema,
    MFATenantMetric: MFATenantMetricSchema,
    MaximumPasswordAge: MaximumPasswordAgeSchema,
    MemberDeleteRequest: MemberDeleteRequestSchema,
    MemberRequest: MemberRequestSchema,
    MemberResponse: MemberResponseSchema,
    MessageTemplate: MessageTemplateSchema,
    MessageTemplateRequest: MessageTemplateRequestSchema,
    MessageTemplateResponse: MessageTemplateResponseSchema,
    MessageType: MessageTypeSchema,
    MessengerRequest: MessengerRequestSchema,
    MessengerResponse: MessengerResponseSchema,
    MessengerType: MessengerTypeSchema,
    MetaData: MetaDataSchema,
    MinimumPasswordAge: MinimumPasswordAgeSchema,
    MonthlyActiveUserReportResponse: MonthlyActiveUserReportResponseSchema,
    MultiFactorAction: MultiFactorActionSchema,
    MultiFactorAuthenticatorMethod: MultiFactorAuthenticatorMethodSchema,
    MultiFactorEmailMethod: MultiFactorEmailMethodSchema,
    MultiFactorEmailTemplate: MultiFactorEmailTemplateSchema,
    MultiFactorLoginPolicy: MultiFactorLoginPolicySchema,
    MultiFactorSMSMethod: MultiFactorSMSMethodSchema,
    MultiFactorSMSTemplate: MultiFactorSMSTemplateSchema,
    MultiFactorVoiceMethod: MultiFactorVoiceMethodSchema,
    MultiFactorVoiceTemplate: MultiFactorVoiceTemplateSchema,
    NintendoApplicationConfiguration: NintendoApplicationConfigurationSchema,
    NintendoIdentityProvider: NintendoIdentityProviderSchema,
    OAuth2Configuration: OAuth2ConfigurationSchema,
    OAuthApplicationRelationship: OAuthApplicationRelationshipSchema,
    OAuthConfigurationResponse: OAuthConfigurationResponseSchema,
    OAuthScopeConsentMode: OAuthScopeConsentModeSchema,
    OAuthScopeHandlingPolicy: OAuthScopeHandlingPolicySchema,
    Oauth2AuthorizedURLValidationPolicy: Oauth2AuthorizedURLValidationPolicySchema,
    ObjectState: ObjectStateSchema,
    OpenIdConnectApplicationConfiguration: OpenIdConnectApplicationConfigurationSchema,
    OpenIdConnectIdentityProvider: OpenIdConnectIdentityProviderSchema,
    PasswordBreachDetection: PasswordBreachDetectionSchema,
    PasswordEncryptionConfiguration: PasswordEncryptionConfigurationSchema,
    PasswordType: PasswordTypeSchema,
    PasswordValidationRules: PasswordValidationRulesSchema,
    PasswordValidationRulesResponse: PasswordValidationRulesResponseSchema,
    PasswordlessConfiguration: PasswordlessConfigurationSchema,
    PasswordlessLoginRequest: PasswordlessLoginRequestSchema,
    PasswordlessSendRequest: PasswordlessSendRequestSchema,
    PasswordlessStartRequest: PasswordlessStartRequestSchema,
    PasswordlessStartResponse: PasswordlessStartResponseSchema,
    PasswordlessStrategy: PasswordlessStrategySchema,
    PendingIdPLink: PendingIdPLinkSchema,
    PendingResponse: PendingResponseSchema,
    PhoneUnverifiedOptions: PhoneUnverifiedOptionsSchema,
    PreviewMessageTemplateRequest: PreviewMessageTemplateRequestSchema,
    PreviewMessageTemplateResponse: PreviewMessageTemplateResponseSchema,
    PreviewRequest: PreviewRequestSchema,
    PreviewResponse: PreviewResponseSchema,
    ProofKeyForCodeExchangePolicy: ProofKeyForCodeExchangePolicySchema,
    ProvidedScopePolicy: ProvidedScopePolicySchema,
    ProviderLambdaConfiguration: ProviderLambdaConfigurationSchema,
    PublicKeyCredentialCreationOptions: PublicKeyCredentialCreationOptionsSchema,
    PublicKeyCredentialDescriptor: PublicKeyCredentialDescriptorSchema,
    PublicKeyCredentialParameters: PublicKeyCredentialParametersSchema,
    PublicKeyCredentialRelyingPartyEntity: PublicKeyCredentialRelyingPartyEntitySchema,
    PublicKeyCredentialRequestOptions: PublicKeyCredentialRequestOptionsSchema,
    PublicKeyCredentialType: PublicKeyCredentialTypeSchema,
    PublicKeyCredentialUserEntity: PublicKeyCredentialUserEntitySchema,
    PublicKeyResponse: PublicKeyResponseSchema,
    RateLimitedRequestConfiguration: RateLimitedRequestConfigurationSchema,
    ReactorFeatureStatus: ReactorFeatureStatusSchema,
    ReactorMetrics: ReactorMetricsSchema,
    ReactorMetricsResponse: ReactorMetricsResponseSchema,
    ReactorRequest: ReactorRequestSchema,
    ReactorResponse: ReactorResponseSchema,
    ReactorStatus: ReactorStatusSchema,
    RecentLoginResponse: RecentLoginResponseSchema,
    RefreshRequest: RefreshRequestSchema,
    RefreshToken: RefreshTokenSchema,
    RefreshTokenExpirationPolicy: RefreshTokenExpirationPolicySchema,
    RefreshTokenImportRequest: RefreshTokenImportRequestSchema,
    RefreshTokenOneTimeUseConfiguration: RefreshTokenOneTimeUseConfigurationSchema,
    RefreshTokenResponse: RefreshTokenResponseSchema,
    RefreshTokenRevocationPolicy: RefreshTokenRevocationPolicySchema,
    RefreshTokenRevokeRequest: RefreshTokenRevokeRequestSchema,
    RefreshTokenSlidingWindowConfiguration: RefreshTokenSlidingWindowConfigurationSchema,
    RefreshTokenUsagePolicy: RefreshTokenUsagePolicySchema,
    RegistrationConfiguration: RegistrationConfigurationSchema,
    RegistrationDeleteRequest: RegistrationDeleteRequestSchema,
    RegistrationReportResponse: RegistrationReportResponseSchema,
    RegistrationRequest: RegistrationRequestSchema,
    RegistrationResponse: RegistrationResponseSchema,
    RegistrationType: RegistrationTypeSchema,
    RegistrationUnverifiedOptions: RegistrationUnverifiedOptionsSchema,
    ReindexRequest: ReindexRequestSchema,
    RememberPreviousPasswords: RememberPreviousPasswordsSchema,
    Requirable: RequirableSchema,
    ResidentKeyRequirement: ResidentKeyRequirementSchema,
    SAMLLogoutBehavior: SAMLLogoutBehaviorSchema,
    SAMLv2AssertionConfiguration: SAMLv2AssertionConfigurationSchema,
    SAMLv2AssertionDecryptionConfiguration: SAMLv2AssertionDecryptionConfigurationSchema,
    SAMLv2AssertionEncryptionConfiguration: SAMLv2AssertionEncryptionConfigurationSchema,
    SAMLv2Configuration: SAMLv2ConfigurationSchema,
    SAMLv2DestinationAssertionConfiguration: SAMLv2DestinationAssertionConfigurationSchema,
    SAMLv2DestinationAssertionPolicy: SAMLv2DestinationAssertionPolicySchema,
    SAMLv2IdPInitiatedIdentityProvider: SAMLv2IdPInitiatedIdentityProviderSchema,
    SAMLv2IdPInitiatedLoginConfiguration: SAMLv2IdPInitiatedLoginConfigurationSchema,
    SAMLv2IdentityProvider: SAMLv2IdentityProviderSchema,
    SAMLv2IdpInitiatedConfiguration: SAMLv2IdpInitiatedConfigurationSchema,
    SAMLv2Logout: SAMLv2LogoutSchema,
    SAMLv2SingleLogout: SAMLv2SingleLogoutSchema,
    SMSMessage: SMSMessageSchema,
    SearchRequest: SearchRequestSchema,
    SearchResponse: SearchResponseSchema,
    SecretResponse: SecretResponseSchema,
    SecureGeneratorConfiguration: SecureGeneratorConfigurationSchema,
    SecureGeneratorType: SecureGeneratorTypeSchema,
    SelfServiceFormConfiguration: SelfServiceFormConfigurationSchema,
    SendRequest: SendRequestSchema,
    SendResponse: SendResponseSchema,
    SendSetPasswordIdentityType: SendSetPasswordIdentityTypeSchema,
    SimpleThemeVariables: SimpleThemeVariablesSchema,
    SonyPSNApplicationConfiguration: SonyPSNApplicationConfigurationSchema,
    SonyPSNIdentityProvider: SonyPSNIdentityProviderSchema,
    Sort: SortSchema,
    SortField: SortFieldSchema,
    StatusResponse: StatusResponseSchema,
    SteamAPIMode: SteamAPIModeSchema,
    SteamApplicationConfiguration: SteamApplicationConfigurationSchema,
    SteamIdentityProvider: SteamIdentityProviderSchema,
    SystemConfiguration: SystemConfigurationSchema,
    SystemConfigurationRequest: SystemConfigurationRequestSchema,
    SystemConfigurationResponse: SystemConfigurationResponseSchema,
    SystemTrustedProxyConfiguration: SystemTrustedProxyConfigurationSchema,
    SystemTrustedProxyConfigurationPolicy: SystemTrustedProxyConfigurationPolicySchema,
    TOTPAlgorithm: TOTPAlgorithmSchema,
    Templates: TemplatesSchema,
    Tenant: TenantSchema,
    TenantAccessControlConfiguration: TenantAccessControlConfigurationSchema,
    TenantCaptchaConfiguration: TenantCaptchaConfigurationSchema,
    TenantDeleteRequest: TenantDeleteRequestSchema,
    TenantFormConfiguration: TenantFormConfigurationSchema,
    TenantLambdaConfiguration: TenantLambdaConfigurationSchema,
    TenantLoginConfiguration: TenantLoginConfigurationSchema,
    TenantManagerApplicationConfiguration: TenantManagerApplicationConfigurationSchema,
    TenantManagerConfiguration: TenantManagerConfigurationSchema,
    TenantManagerConfigurationRequest: TenantManagerConfigurationRequestSchema,
    TenantManagerConfigurationResponse: TenantManagerConfigurationResponseSchema,
    TenantManagerIdentityProviderTypeConfiguration:
      TenantManagerIdentityProviderTypeConfigurationSchema,
    TenantManagerIdentityProviderTypeConfigurationRequest:
      TenantManagerIdentityProviderTypeConfigurationRequestSchema,
    TenantManagerIdentityProviderTypeConfigurationResponse:
      TenantManagerIdentityProviderTypeConfigurationResponseSchema,
    TenantMultiFactorConfiguration: TenantMultiFactorConfigurationSchema,
    TenantOAuth2Configuration: TenantOAuth2ConfigurationSchema,
    TenantPhoneConfiguration: TenantPhoneConfigurationSchema,
    TenantRateLimitConfiguration: TenantRateLimitConfigurationSchema,
    TenantRegistrationConfiguration: TenantRegistrationConfigurationSchema,
    TenantRequest: TenantRequestSchema,
    TenantResponse: TenantResponseSchema,
    TenantSCIMServerConfiguration: TenantSCIMServerConfigurationSchema,
    TenantSSOConfiguration: TenantSSOConfigurationSchema,
    TenantSearchCriteria: TenantSearchCriteriaSchema,
    TenantSearchRequest: TenantSearchRequestSchema,
    TenantSearchResponse: TenantSearchResponseSchema,
    TenantTokenExchangeConfiguration: TenantTokenExchangeConfigurationSchema,
    TenantUserDeletePolicy: TenantUserDeletePolicySchema,
    TenantUsernameConfiguration: TenantUsernameConfigurationSchema,
    TenantWebAuthnConfiguration: TenantWebAuthnConfigurationSchema,
    TenantWebAuthnWorkflowConfiguration: TenantWebAuthnWorkflowConfigurationSchema,
    Theme: ThemeSchema,
    ThemeRequest: ThemeRequestSchema,
    ThemeResponse: ThemeResponseSchema,
    ThemeSearchCriteria: ThemeSearchCriteriaSchema,
    ThemeSearchRequest: ThemeSearchRequestSchema,
    ThemeSearchResponse: ThemeSearchResponseSchema,
    ThemeType: ThemeTypeSchema,
    TimeBasedDeletePolicy: TimeBasedDeletePolicySchema,
    TokenExchangeAuditLogConfiguration: TokenExchangeAuditLogConfigurationSchema,
    TokenExchangePolicyEngine: TokenExchangePolicyEngineSchema,
    Totals: TotalsSchema,
    TotalsReportResponse: TotalsReportResponseSchema,
    TransactionType: TransactionTypeSchema,
    TwitchApplicationConfiguration: TwitchApplicationConfigurationSchema,
    TwitchIdentityProvider: TwitchIdentityProviderSchema,
    TwitterApplicationConfiguration: TwitterApplicationConfigurationSchema,
    TwitterIdentityProvider: TwitterIdentityProviderSchema,
    TwoFactorDisableRequest: TwoFactorDisableRequestSchema,
    TwoFactorLoginRequest: TwoFactorLoginRequestSchema,
    TwoFactorMethod: TwoFactorMethodSchema,
    TwoFactorRecoveryCodeResponse: TwoFactorRecoveryCodeResponseSchema,
    TwoFactorRequest: TwoFactorRequestSchema,
    TwoFactorResponse: TwoFactorResponseSchema,
    TwoFactorSendRequest: TwoFactorSendRequestSchema,
    TwoFactorStartRequest: TwoFactorStartRequestSchema,
    TwoFactorStartResponse: TwoFactorStartResponseSchema,
    TwoFactorStatusRequest: TwoFactorStatusRequestSchema,
    TwoFactorStatusResponse: TwoFactorStatusResponseSchema,
    TwoFactorTrust: TwoFactorTrustSchema,
    TwoFactorUpdateRequest: TwoFactorUpdateRequestSchema,
    UIConfiguration: UIConfigurationSchema,
    UniqueUsernameConfiguration: UniqueUsernameConfigurationSchema,
    UniqueUsernameStrategy: UniqueUsernameStrategySchema,
    UniversalApplicationConfiguration: UniversalApplicationConfigurationSchema,
    UnknownScopePolicy: UnknownScopePolicySchema,
    UnverifiedBehavior: UnverifiedBehaviorSchema,
    UsageDataConfiguration: UsageDataConfigurationSchema,
    User: UserSchema,
    UserAction: UserActionSchema,
    UserActionLog: UserActionLogSchema,
    UserActionOption: UserActionOptionSchema,
    UserActionReason: UserActionReasonSchema,
    UserActionReasonRequest: UserActionReasonRequestSchema,
    UserActionReasonResponse: UserActionReasonResponseSchema,
    UserActionRequest: UserActionRequestSchema,
    UserActionResponse: UserActionResponseSchema,
    UserComment: UserCommentSchema,
    UserCommentRequest: UserCommentRequestSchema,
    UserCommentResponse: UserCommentResponseSchema,
    UserCommentSearchCriteria: UserCommentSearchCriteriaSchema,
    UserCommentSearchRequest: UserCommentSearchRequestSchema,
    UserCommentSearchResponse: UserCommentSearchResponseSchema,
    UserConsent: UserConsentSchema,
    UserConsentRequest: UserConsentRequestSchema,
    UserConsentResponse: UserConsentResponseSchema,
    UserDeleteRequest: UserDeleteRequestSchema,
    UserDeleteResponse: UserDeleteResponseSchema,
    UserDeleteSingleRequest: UserDeleteSingleRequestSchema,
    UserIdentity: UserIdentitySchema,
    UserRegistration: UserRegistrationSchema,
    UserRequest: UserRequestSchema,
    UserResponse: UserResponseSchema,
    UserSearchCriteria: UserSearchCriteriaSchema,
    UserTwoFactorConfiguration: UserTwoFactorConfigurationSchema,
    UserVerificationRequirement: UserVerificationRequirementSchema,
    UsernameModeration: UsernameModerationSchema,
    ValidateResponse: ValidateResponseSchema,
    VerificationId: VerificationIdSchema,
    VerificationStrategy: VerificationStrategySchema,
    VerifyCompleteRequest: VerifyCompleteRequestSchema,
    VerifyCompleteResponse: VerifyCompleteResponseSchema,
    VerifyEmailRequest: VerifyEmailRequestSchema,
    VerifyEmailResponse: VerifyEmailResponseSchema,
    VerifyRegistrationRequest: VerifyRegistrationRequestSchema,
    VerifyRegistrationResponse: VerifyRegistrationResponseSchema,
    VerifyRequest: VerifyRequestSchema,
    VerifySendRequest: VerifySendRequestSchema,
    VerifyStartRequest: VerifyStartRequestSchema,
    VerifyStartResponse: VerifyStartResponseSchema,
    VersionResponse: VersionResponseSchema,
    WebAuthnAssertResponse: WebAuthnAssertResponseSchema,
    WebAuthnAuthenticatorAuthenticationResponse: WebAuthnAuthenticatorAuthenticationResponseSchema,
    WebAuthnAuthenticatorRegistrationResponse: WebAuthnAuthenticatorRegistrationResponseSchema,
    WebAuthnCredential: WebAuthnCredentialSchema,
    WebAuthnCredentialImportRequest: WebAuthnCredentialImportRequestSchema,
    WebAuthnCredentialResponse: WebAuthnCredentialResponseSchema,
    WebAuthnExtensionsClientOutputs: WebAuthnExtensionsClientOutputsSchema,
    WebAuthnLoginRequest: WebAuthnLoginRequestSchema,
    WebAuthnPublicKeyAuthenticationRequest: WebAuthnPublicKeyAuthenticationRequestSchema,
    WebAuthnPublicKeyRegistrationRequest: WebAuthnPublicKeyRegistrationRequestSchema,
    WebAuthnRegisterCompleteRequest: WebAuthnRegisterCompleteRequestSchema,
    WebAuthnRegisterCompleteResponse: WebAuthnRegisterCompleteResponseSchema,
    WebAuthnRegisterStartRequest: WebAuthnRegisterStartRequestSchema,
    WebAuthnRegisterStartResponse: WebAuthnRegisterStartResponseSchema,
    WebAuthnRegistrationExtensionOptions: WebAuthnRegistrationExtensionOptionsSchema,
    WebAuthnStartRequest: WebAuthnStartRequestSchema,
    WebAuthnStartResponse: WebAuthnStartResponseSchema,
    WebAuthnWorkflow: WebAuthnWorkflowSchema,
    Webhook: WebhookSchema,
    WebhookAttemptLog: WebhookAttemptLogSchema,
    WebhookAttemptLogResponse: WebhookAttemptLogResponseSchema,
    WebhookAttemptResult: WebhookAttemptResultSchema,
    WebhookCallResponse: WebhookCallResponseSchema,
    WebhookEventLog: WebhookEventLogSchema,
    WebhookEventLogConfiguration: WebhookEventLogConfigurationSchema,
    WebhookEventLogResponse: WebhookEventLogResponseSchema,
    WebhookEventLogSearchCriteria: WebhookEventLogSearchCriteriaSchema,
    WebhookEventLogSearchRequest: WebhookEventLogSearchRequestSchema,
    WebhookEventLogSearchResponse: WebhookEventLogSearchResponseSchema,
    WebhookEventResult: WebhookEventResultSchema,
    WebhookRequest: WebhookRequestSchema,
    WebhookResponse: WebhookResponseSchema,
    WebhookSearchCriteria: WebhookSearchCriteriaSchema,
    WebhookSearchRequest: WebhookSearchRequestSchema,
    WebhookSearchResponse: WebhookSearchResponseSchema,
    WebhookSignatureConfiguration: WebhookSignatureConfigurationSchema,
    XMLSignatureLocation: XMLSignatureLocationSchema,
    XboxApplicationConfiguration: XboxApplicationConfigurationSchema,
    XboxIdentityProvider: XboxIdentityProviderSchema,
    ZoneId: ZoneIdSchema,
    ZonedDateTime: ZonedDateTimeSchema,
  })
  .post('/api/api-key', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'APIKeyRequest',
    response: { 200: 'APIKeyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an API key. You can optionally specify a unique Id for the key, if not provided one will be generated. an API key can only be created with equal or lesser authority. An API key cannot create another API key unless it is granted  to that API key.  If an API key is locked to a tenant, it can only create API Keys for that same tenant.',
      operationId: 'createAPIKey',
    },
  })
  .get('/api/api-key/:keyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveAPIKeyWithIdParams,
    response: { 200: 'APIKeyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves an authentication API key for the given Id.',
      operationId: 'retrieveAPIKeyWithId',
    },
  })
  .put('/api/api-key/:keyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAPIKeyWithIdParams,
    body: 'APIKeyRequest',
    response: { 200: 'APIKeyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates an API key with the given Id.',
      operationId: 'updateAPIKeyWithId',
    },
  })
  .post('/api/api-key/:keyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createAPIKeyWithIdParams,
    body: 'APIKeyRequest',
    response: { 200: 'APIKeyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an API key. You can optionally specify a unique Id for the key, if not provided one will be generated. an API key can only be created with equal or lesser authority. An API key cannot create another API key unless it is granted  to that API key.  If an API key is locked to a tenant, it can only create API Keys for that same tenant.',
      operationId: 'createAPIKeyWithId',
    },
  })
  .delete('/api/api-key/:keyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAPIKeyWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the API key for the given Id.',
      operationId: 'deleteAPIKeyWithId',
    },
  })
  .patch('/api/api-key/:keyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchAPIKeyWithIdParams,
    body: 'APIKeyRequest',
    response: { 200: 'APIKeyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates an API key with the given Id.',
      operationId: 'patchAPIKeyWithId',
    },
  })
  .get('/api/application', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveApplicationQuery,
    headers: ApiModel.retrieveApplicationHeaders,
    response: { 200: 'ApplicationResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves all the applications that are currently inactive. OR Retrieves the application for the given Id or all the applications if the Id is null.',
      operationId: 'retrieveApplication',
    },
  })
  .post('/api/application', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createApplicationHeaders,
    body: 'ApplicationRequest',
    response: { 200: 'ApplicationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an application. You can optionally specify an Id for the application, if not provided one will be generated.',
      operationId: 'createApplication',
    },
  })
  .post('/api/application/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationSearchRequest',
    response: { 200: 'ApplicationSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches applications with the specified criteria and pagination.',
      operationId: 'searchApplicationsWithId',
    },
  })
  .get('/api/application/:applicationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveApplicationWithIdParams,
    headers: ApiModel.retrieveApplicationWithIdHeaders,
    response: { 200: 'ApplicationResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the application for the given Id or all the applications if the Id is null.',
      operationId: 'retrieveApplicationWithId',
    },
  })
  .put('/api/application/:applicationId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateApplicationWithIdParams,
    query: ApiModel.updateApplicationWithIdQuery,
    headers: ApiModel.updateApplicationWithIdHeaders,
    body: 'ApplicationRequest',
    response: { 200: 'ApplicationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Updates the application with the given Id. OR Reactivates the application with the given Id.',
      operationId: 'updateApplicationWithId',
    },
  })
  .post('/api/application/:applicationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createApplicationWithIdParams,
    headers: ApiModel.createApplicationWithIdHeaders,
    body: 'ApplicationRequest',
    response: { 200: 'ApplicationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an application. You can optionally specify an Id for the application, if not provided one will be generated.',
      operationId: 'createApplicationWithId',
    },
  })
  .delete('/api/application/:applicationId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApplicationWithIdParams,
    query: ApiModel.deleteApplicationWithIdQuery,
    headers: ApiModel.deleteApplicationWithIdHeaders,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Hard deletes an application. This is a dangerous operation and should not be used in most circumstances. This will delete the application, any registrations for that application, metrics and reports for the application, all the roles for the application, and any other data associated with the application. This operation could take a very long time, depending on the amount of data in your database. OR Deactivates the application with the given Id.',
      operationId: 'deleteApplicationWithId',
    },
  })
  .patch('/api/application/:applicationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApplicationWithIdParams,
    headers: ApiModel.patchApplicationWithIdHeaders,
    body: 'ApplicationRequest',
    response: { 200: 'ApplicationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the application with the given Id.',
      operationId: 'patchApplicationWithId',
    },
  })
  .get('/api/application/:applicationId/oauth-configuration', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveOauthConfigurationWithIdParams,
    headers: ApiModel.retrieveOauthConfigurationWithIdHeaders,
    response: { 200: 'OAuthConfigurationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieves the Oauth2 configuration for the application for the given Application Id.',
      operationId: 'retrieveOauthConfigurationWithId',
    },
  })
  .post('/api/application/:applicationId/role', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createApplicationRoleParams,
    headers: ApiModel.createApplicationRoleHeaders,
    body: 'ApplicationRequest',
    response: { 200: 'ApplicationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a new role for an application. You must specify the Id of the application you are creating the role for. You can optionally specify an Id for the role inside the ApplicationRole object itself, if not provided one will be generated.',
      operationId: 'createApplicationRole',
    },
  })
  .put('/api/application/:applicationId/role/:roleId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateApplicationRoleWithIdParams,
    headers: ApiModel.updateApplicationRoleWithIdHeaders,
    body: 'ApplicationRequest',
    response: { 200: 'ApplicationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the application role with the given Id for the application.',
      operationId: 'updateApplicationRoleWithId',
    },
  })
  .post('/api/application/:applicationId/role/:roleId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createApplicationRoleWithIdParams,
    headers: ApiModel.createApplicationRoleWithIdHeaders,
    body: 'ApplicationRequest',
    response: { 200: 'ApplicationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a new role for an application. You must specify the Id of the application you are creating the role for. You can optionally specify an Id for the role inside the ApplicationRole object itself, if not provided one will be generated.',
      operationId: 'createApplicationRoleWithId',
    },
  })
  .delete('/api/application/:applicationId/role/:roleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApplicationRoleWithIdParams,
    headers: ApiModel.deleteApplicationRoleWithIdHeaders,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Hard deletes an application role. This is a dangerous operation and should not be used in most circumstances. This permanently removes the given role from all users that had it.',
      operationId: 'deleteApplicationRoleWithId',
    },
  })
  .patch('/api/application/:applicationId/role/:roleId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApplicationRoleWithIdParams,
    headers: ApiModel.patchApplicationRoleWithIdHeaders,
    body: 'ApplicationRequest',
    response: { 200: 'ApplicationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Updates, via PATCH, the application role with the given Id for the application.',
      operationId: 'patchApplicationRoleWithId',
    },
  })
  .post('/api/application/:applicationId/scope', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOAuthScopeParams,
    headers: ApiModel.createOAuthScopeHeaders,
    body: 'ApplicationOAuthScopeRequest',
    response: { 200: 'ApplicationOAuthScopeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a new custom OAuth scope for an application. You must specify the Id of the application you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
      operationId: 'createOAuthScope',
    },
  })
  .get('/api/application/:applicationId/scope/:scopeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveOAuthScopeWithIdParams,
    headers: ApiModel.retrieveOAuthScopeWithIdHeaders,
    response: { 200: 'ApplicationOAuthScopeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves a custom OAuth scope.',
      operationId: 'retrieveOAuthScopeWithId',
    },
  })
  .put('/api/application/:applicationId/scope/:scopeId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOAuthScopeWithIdParams,
    headers: ApiModel.updateOAuthScopeWithIdHeaders,
    body: 'ApplicationOAuthScopeRequest',
    response: { 200: 'ApplicationOAuthScopeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the OAuth scope with the given Id for the application.',
      operationId: 'updateOAuthScopeWithId',
    },
  })
  .post('/api/application/:applicationId/scope/:scopeId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOAuthScopeWithIdParams,
    headers: ApiModel.createOAuthScopeWithIdHeaders,
    body: 'ApplicationOAuthScopeRequest',
    response: { 200: 'ApplicationOAuthScopeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a new custom OAuth scope for an application. You must specify the Id of the application you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
      operationId: 'createOAuthScopeWithId',
    },
  })
  .delete('/api/application/:applicationId/scope/:scopeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOAuthScopeWithIdParams,
    headers: ApiModel.deleteOAuthScopeWithIdHeaders,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        "Hard deletes a custom OAuth scope. OAuth workflows that are still requesting the deleted OAuth scope may fail depending on the application's unknown scope policy.",
      operationId: 'deleteOAuthScopeWithId',
    },
  })
  .patch('/api/application/:applicationId/scope/:scopeId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchOAuthScopeWithIdParams,
    headers: ApiModel.patchOAuthScopeWithIdHeaders,
    body: 'ApplicationOAuthScopeRequest',
    response: { 200: 'ApplicationOAuthScopeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Updates, via PATCH, the custom OAuth scope with the given Id for the application.',
      operationId: 'patchOAuthScopeWithId',
    },
  })
  .get('/api/cimd/domain', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CimdDomainResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves all the CIMD domains for the tenant in context.',
      operationId: 'retrieveCimdDomainsWithId',
    },
  })
  .post('/api/cimd/domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CimdDomainRequest',
    response: { 200: 'CimdDomainResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a CIMD domain. You can optionally provide an Id for the CIMD domain, if not provided one will be generated.',
      operationId: 'createCimdDomain',
    },
  })
  .post('/api/cimd/domain/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CimdDomainSearchRequest',
    response: { 200: 'CimdDomainSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches the CIMD domains with the specified criteria and pagination.',
      operationId: 'searchCimdDomainsWithId',
    },
  })
  .get('/api/cimd/domain/:domainId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveCimdDomainWithIdParams,
    response: { 200: 'CimdDomainResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the CIMD domain for the given Id.',
      operationId: 'retrieveCimdDomainWithId',
    },
  })
  .put('/api/cimd/domain/:domainId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateCimdDomainWithIdParams,
    body: 'CimdDomainRequest',
    response: { 200: 'CimdDomainResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the CIMD domain with the given Id.',
      operationId: 'updateCimdDomainWithId',
    },
  })
  .post('/api/cimd/domain/:domainId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCimdDomainWithIdParams,
    body: 'CimdDomainRequest',
    response: { 200: 'CimdDomainResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a CIMD domain. You can optionally provide an Id for the CIMD domain, if not provided one will be generated.',
      operationId: 'createCimdDomainWithId',
    },
  })
  .delete('/api/cimd/domain/:domainId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCimdDomainWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the CIMD domain for the given Id.',
      operationId: 'deleteCimdDomainWithId',
    },
  })
  .patch('/api/cimd/domain/:domainId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCimdDomainWithIdParams,
    body: 'CimdDomainRequest',
    response: { 200: 'CimdDomainResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the CIMD domain with the given Id.',
      operationId: 'patchCimdDomainWithId',
    },
  })
  .post('/api/cimd/domain/:domainId/scope', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCimdDomainOAuthScopeParams,
    body: 'CimdDomainOAuthScopeRequest',
    response: { 200: 'CimdDomainOAuthScopeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a new custom OAuth scope for a CIMD Domain. You must specify the Id of the CIMD domain you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
      operationId: 'createCimdDomainOAuthScope',
    },
  })
  .get('/api/cimd/domain/:domainId/scope/:scopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveCimdDomainOAuthScopeWithIdParams,
    response: { 200: 'CimdDomainOAuthScopeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves a custom OAuth scope for a CIMD Domain.',
      operationId: 'retrieveCimdDomainOAuthScopeWithId',
    },
  })
  .put('/api/cimd/domain/:domainId/scope/:scopeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateCimdDomainOAuthScopeWithIdParams,
    body: 'CimdDomainOAuthScopeRequest',
    response: { 200: 'CimdDomainOAuthScopeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the OAuth scope with the given Id for the CIMD domain.',
      operationId: 'updateCimdDomainOAuthScopeWithId',
    },
  })
  .post('/api/cimd/domain/:domainId/scope/:scopeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCimdDomainOAuthScopeWithIdParams,
    body: 'CimdDomainOAuthScopeRequest',
    response: { 200: 'CimdDomainOAuthScopeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a new custom OAuth scope for a CIMD Domain. You must specify the Id of the CIMD domain you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
      operationId: 'createCimdDomainOAuthScopeWithId',
    },
  })
  .delete('/api/cimd/domain/:domainId/scope/:scopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCimdDomainOAuthScopeWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        "Hard deletes a custom OAuth scope for a CIMD Domain. OAuth workflows that are still requesting the deleted OAuth scope may fail depending on the CIMD domain's unknown scope policy.",
      operationId: 'deleteCimdDomainOAuthScopeWithId',
    },
  })
  .patch('/api/cimd/domain/:domainId/scope/:scopeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCimdDomainOAuthScopeWithIdParams,
    body: 'CimdDomainOAuthScopeRequest',
    response: { 200: 'CimdDomainOAuthScopeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Updates, via PATCH, the custom OAuth scope with the given Id for the CIMD domain.',
      operationId: 'patchCimdDomainOAuthScopeWithId',
    },
  })
  .post('/api/cimd/registration/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CimdClientRegistrationSearchRequest',
    response: { 200: 'CimdClientRegistrationSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Searches the CIMD client registrations with the specified criteria and pagination.',
      operationId: 'searchCimdClientRegistrationsWithId',
    },
  })
  .get('/api/cimd/registration/:registrationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveCimdClientRegistrationWithIdParams,
    response: { 200: 'CimdClientRegistrationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the CIMD client registration for the given Id.',
      operationId: 'retrieveCimdClientRegistrationWithId',
    },
  })
  .delete('/api/cimd/registration/:registrationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCimdClientRegistrationWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Deletes the CIMD client registration for the given Id, along with its refresh tokens.',
      operationId: 'deleteCimdClientRegistrationWithId',
    },
  })
  .get('/api/connector', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ConnectorResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves all the connectors.',
      operationId: 'retrieveConnectorsWithId',
    },
  })
  .post('/api/connector', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorRequest',
    response: { 200: 'ConnectorResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a connector.  You can optionally specify an Id for the connector, if not provided one will be generated.',
      operationId: 'createConnector',
    },
  })
  .get('/api/connector/:connectorId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveConnectorWithIdParams,
    response: { 200: 'ConnectorResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves the connector with the given Id.',
      operationId: 'retrieveConnectorWithId',
    },
  })
  .put('/api/connector/:connectorId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateConnectorWithIdParams,
    body: 'ConnectorRequest',
    response: { 200: 'ConnectorResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the connector with the given Id.',
      operationId: 'updateConnectorWithId',
    },
  })
  .post('/api/connector/:connectorId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createConnectorWithIdParams,
    body: 'ConnectorRequest',
    response: { 200: 'ConnectorResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a connector.  You can optionally specify an Id for the connector, if not provided one will be generated.',
      operationId: 'createConnectorWithId',
    },
  })
  .delete('/api/connector/:connectorId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteConnectorWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the connector for the given Id.',
      operationId: 'deleteConnectorWithId',
    },
  })
  .patch('/api/connector/:connectorId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchConnectorWithIdParams,
    body: 'ConnectorRequest',
    response: { 200: 'ConnectorResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the connector with the given Id.',
      operationId: 'patchConnectorWithId',
    },
  })
  .get('/api/consent', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.retrieveConsentsWithIdHeaders,
    response: { 200: 'ConsentResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves all the consent.',
      operationId: 'retrieveConsentsWithId',
    },
  })
  .post('/api/consent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createConsentHeaders,
    body: 'ConsentRequest',
    response: { 200: 'ConsentResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a user consent type. You can optionally specify an Id for the consent type, if not provided one will be generated.',
      operationId: 'createConsent',
    },
  })
  .get('/api/consent/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchConsentsByParametersWithIdQuery,
    response: { 200: 'ConsentSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches consents with the specified criteria and pagination.',
      operationId: 'searchConsentsByParametersWithId',
    },
  })
  .post('/api/consent/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConsentSearchRequest',
    response: { 200: 'ConsentSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches consents with the specified criteria and pagination.',
      operationId: 'searchConsentsWithId',
    },
  })
  .get('/api/consent/:consentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveConsentWithIdParams,
    headers: ApiModel.retrieveConsentWithIdHeaders,
    response: { 200: 'ConsentResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves the Consent for the given Id.',
      operationId: 'retrieveConsentWithId',
    },
  })
  .put('/api/consent/:consentId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateConsentWithIdParams,
    headers: ApiModel.updateConsentWithIdHeaders,
    body: 'ConsentRequest',
    response: { 200: 'ConsentResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the consent with the given Id.',
      operationId: 'updateConsentWithId',
    },
  })
  .post('/api/consent/:consentId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createConsentWithIdParams,
    headers: ApiModel.createConsentWithIdHeaders,
    body: 'ConsentRequest',
    response: { 200: 'ConsentResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a user consent type. You can optionally specify an Id for the consent type, if not provided one will be generated.',
      operationId: 'createConsentWithId',
    },
  })
  .delete('/api/consent/:consentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteConsentWithIdParams,
    headers: ApiModel.deleteConsentWithIdHeaders,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the consent for the given Id.',
      operationId: 'deleteConsentWithId',
    },
  })
  .patch('/api/consent/:consentId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchConsentWithIdParams,
    headers: ApiModel.patchConsentWithIdHeaders,
    body: 'ConsentRequest',
    response: { 200: 'ConsentResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the consent with the given Id.',
      operationId: 'patchConsentWithId',
    },
  })
  .post('/api/email/send/:emailTemplateId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.sendEmailWithIdParams,
    body: 'SendRequest',
    response: { 200: 'SendResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Send an email using an email template Id. You can optionally provide <code>requestData</code> to access key value pairs in the email template.',
      operationId: 'sendEmailWithId',
    },
  })
  .get('/api/email/template', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.retrieveEmailTemplateHeaders,
    response: { 200: 'EmailTemplateResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        "Retrieves the email template for the given Id. If you don't specify the Id, this will return all the email templates.",
      operationId: 'retrieveEmailTemplate',
    },
  })
  .post('/api/email/template', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createEmailTemplateHeaders,
    body: 'EmailTemplateRequest',
    response: { 200: 'EmailTemplateResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an email template. You can optionally specify an Id for the template, if not provided one will be generated.',
      operationId: 'createEmailTemplate',
    },
  })
  .post('/api/email/template/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PreviewRequest',
    response: { 200: 'PreviewResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        "Creates a preview of the email template provided in the request. This allows you to preview an email template that hasn't been saved to the database yet. The entire email template does not need to be provided on the request. This will create the preview based on whatever is given.",
      operationId: 'retrieveEmailTemplatePreviewWithId',
    },
  })
  .post('/api/email/template/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailTemplateSearchRequest',
    response: { 200: 'EmailTemplateSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches email templates with the specified criteria and pagination.',
      operationId: 'searchEmailTemplatesWithId',
    },
  })
  .get('/api/email/template/:emailTemplateId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveEmailTemplateWithIdParams,
    headers: ApiModel.retrieveEmailTemplateWithIdHeaders,
    response: { 200: 'EmailTemplateResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        "Retrieves the email template for the given Id. If you don't specify the Id, this will return all the email templates.",
      operationId: 'retrieveEmailTemplateWithId',
    },
  })
  .put('/api/email/template/:emailTemplateId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateEmailTemplateWithIdParams,
    headers: ApiModel.updateEmailTemplateWithIdHeaders,
    body: 'EmailTemplateRequest',
    response: { 200: 'EmailTemplateResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the email template with the given Id.',
      operationId: 'updateEmailTemplateWithId',
    },
  })
  .post('/api/email/template/:emailTemplateId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createEmailTemplateWithIdParams,
    headers: ApiModel.createEmailTemplateWithIdHeaders,
    body: 'EmailTemplateRequest',
    response: { 200: 'EmailTemplateResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an email template. You can optionally specify an Id for the template, if not provided one will be generated.',
      operationId: 'createEmailTemplateWithId',
    },
  })
  .delete('/api/email/template/:emailTemplateId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteEmailTemplateWithIdParams,
    headers: ApiModel.deleteEmailTemplateWithIdHeaders,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the email template for the given Id.',
      operationId: 'deleteEmailTemplateWithId',
    },
  })
  .patch('/api/email/template/:emailTemplateId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchEmailTemplateWithIdParams,
    headers: ApiModel.patchEmailTemplateWithIdHeaders,
    body: 'EmailTemplateRequest',
    response: { 200: 'EmailTemplateResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the email template with the given Id.',
      operationId: 'patchEmailTemplateWithId',
    },
  })
  .post('/api/entity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createEntityHeaders,
    body: 'EntityRequest',
    response: { 200: 'EntityResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an Entity. You can optionally specify an Id for the Entity. If not provided one will be generated.',
      operationId: 'createEntity',
    },
  })
  .get('/api/entity/grant/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchEntityGrantsByParametersWithIdQuery,
    response: { 200: 'EntityGrantSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches entity grants with the specified criteria and pagination.',
      operationId: 'searchEntityGrantsByParametersWithId',
    },
  })
  .post('/api/entity/grant/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EntityGrantSearchRequest',
    response: { 200: 'EntityGrantSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches Entity Grants with the specified criteria and pagination.',
      operationId: 'searchEntityGrantsWithId',
    },
  })
  .get('/api/entity/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchEntitiesByIdsWithIdQuery,
    response: { 200: 'EntitySearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the entities for the given Ids. If any Id is invalid, it is ignored.',
      operationId: 'searchEntitiesByIdsWithId',
    },
  })
  .put('/api/entity/search', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description:
        'Request a refresh of the Entity search index. This API is not generally necessary and the search index will become consistent in a reasonable amount of time. There may be scenarios where you may wish to manually request an index refresh. One example may be  if you are using the Search API or Delete Tenant API immediately following a Entity Create etc, you may wish to request a refresh to  ensure the index immediately current before making a query request to the search index.',
      operationId: 'refreshEntitySearchIndexWithId',
    },
  })
  .post('/api/entity/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EntitySearchRequest',
    response: { 200: 'EntitySearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches entities with the specified criteria and pagination.',
      operationId: 'searchEntitiesWithId',
    },
  })
  .get('/api/entity/type', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EntityTypeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves all the Entity Types.',
      operationId: 'retrieveEntityTypesWithId',
    },
  })
  .post('/api/entity/type', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EntityTypeRequest',
    response: { 200: 'EntityTypeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a Entity Type. You can optionally specify an Id for the Entity Type, if not provided one will be generated.',
      operationId: 'createEntityType',
    },
  })
  .get('/api/entity/type/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchEntityTypesByParametersWithIdQuery,
    response: { 200: 'EntityTypeSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches entity types with the specified criteria and pagination.',
      operationId: 'searchEntityTypesByParametersWithId',
    },
  })
  .post('/api/entity/type/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EntityTypeSearchRequest',
    response: { 200: 'EntityTypeSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches the entity types with the specified criteria and pagination.',
      operationId: 'searchEntityTypesWithId',
    },
  })
  .get('/api/entity/type/:entityTypeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveEntityTypeWithIdParams,
    response: { 200: 'EntityTypeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the Entity Type for the given Id.',
      operationId: 'retrieveEntityTypeWithId',
    },
  })
  .put('/api/entity/type/:entityTypeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateEntityTypeWithIdParams,
    body: 'EntityTypeRequest',
    response: { 200: 'EntityTypeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the Entity Type with the given Id.',
      operationId: 'updateEntityTypeWithId',
    },
  })
  .post('/api/entity/type/:entityTypeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createEntityTypeWithIdParams,
    body: 'EntityTypeRequest',
    response: { 200: 'EntityTypeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a Entity Type. You can optionally specify an Id for the Entity Type, if not provided one will be generated.',
      operationId: 'createEntityTypeWithId',
    },
  })
  .delete('/api/entity/type/:entityTypeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteEntityTypeWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the Entity Type for the given Id.',
      operationId: 'deleteEntityTypeWithId',
    },
  })
  .patch('/api/entity/type/:entityTypeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchEntityTypeWithIdParams,
    body: 'EntityTypeRequest',
    response: { 200: 'EntityTypeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the Entity Type with the given Id.',
      operationId: 'patchEntityTypeWithId',
    },
  })
  .post('/api/entity/type/:entityTypeId/permission', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createEntityTypePermissionParams,
    body: 'EntityTypeRequest',
    response: { 200: 'EntityTypeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a new permission for an entity type. You must specify the Id of the entity type you are creating the permission for. You can optionally specify an Id for the permission inside the EntityTypePermission object itself, if not provided one will be generated.',
      operationId: 'createEntityTypePermission',
    },
  })
  .put('/api/entity/type/:entityTypeId/permission/:permissionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateEntityTypePermissionWithIdParams,
    body: 'EntityTypeRequest',
    response: { 200: 'EntityTypeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the permission with the given Id for the entity type.',
      operationId: 'updateEntityTypePermissionWithId',
    },
  })
  .post('/api/entity/type/:entityTypeId/permission/:permissionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createEntityTypePermissionWithIdParams,
    body: 'EntityTypeRequest',
    response: { 200: 'EntityTypeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a new permission for an entity type. You must specify the Id of the entity type you are creating the permission for. You can optionally specify an Id for the permission inside the EntityTypePermission object itself, if not provided one will be generated.',
      operationId: 'createEntityTypePermissionWithId',
    },
  })
  .delete('/api/entity/type/:entityTypeId/permission/:permissionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteEntityTypePermissionWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Hard deletes a permission. This is a dangerous operation and should not be used in most circumstances. This permanently removes the given permission from all grants that had it.',
      operationId: 'deleteEntityTypePermissionWithId',
    },
  })
  .patch('/api/entity/type/:entityTypeId/permission/:permissionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchEntityTypePermissionWithIdParams,
    body: 'EntityTypeRequest',
    response: { 200: 'EntityTypeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Patches the permission with the given Id for the entity type.',
      operationId: 'patchEntityTypePermissionWithId',
    },
  })
  .get('/api/entity/:entityId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveEntityWithIdParams,
    headers: ApiModel.retrieveEntityWithIdHeaders,
    response: { 200: 'EntityResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the Entity for the given Id.',
      operationId: 'retrieveEntityWithId',
    },
  })
  .put('/api/entity/:entityId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateEntityWithIdParams,
    headers: ApiModel.updateEntityWithIdHeaders,
    body: 'EntityRequest',
    response: { 200: 'EntityResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the Entity with the given Id.',
      operationId: 'updateEntityWithId',
    },
  })
  .post('/api/entity/:entityId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createEntityWithIdParams,
    headers: ApiModel.createEntityWithIdHeaders,
    body: 'EntityRequest',
    response: { 200: 'EntityResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an Entity. You can optionally specify an Id for the Entity. If not provided one will be generated.',
      operationId: 'createEntityWithId',
    },
  })
  .delete('/api/entity/:entityId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteEntityWithIdParams,
    headers: ApiModel.deleteEntityWithIdHeaders,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the Entity for the given Id.',
      operationId: 'deleteEntityWithId',
    },
  })
  .patch('/api/entity/:entityId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchEntityWithIdParams,
    headers: ApiModel.patchEntityWithIdHeaders,
    body: 'EntityRequest',
    response: { 200: 'EntityResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the Entity with the given Id.',
      operationId: 'patchEntityWithId',
    },
  })
  .get('/api/entity/:entityId/grant', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveEntityGrantWithIdParams,
    query: ApiModel.retrieveEntityGrantWithIdQuery,
    headers: ApiModel.retrieveEntityGrantWithIdHeaders,
    response: { 200: 'EntityGrantResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves an Entity Grant for the given Entity and User/Entity.',
      operationId: 'retrieveEntityGrantWithId',
    },
  })
  .post('/api/entity/:entityId/grant', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.upsertEntityGrantWithIdParams,
    headers: ApiModel.upsertEntityGrantWithIdHeaders,
    body: 'EntityGrantRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates or updates an Entity Grant. This is when a User/Entity is granted permissions to an Entity.',
      operationId: 'upsertEntityGrantWithId',
    },
  })
  .delete('/api/entity/:entityId/grant', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteEntityGrantWithIdParams,
    query: ApiModel.deleteEntityGrantWithIdQuery,
    headers: ApiModel.deleteEntityGrantWithIdHeaders,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes an Entity Grant for the given User or Entity.',
      operationId: 'deleteEntityGrantWithId',
    },
  })
  .get('/api/form', () => { throw new Error('Not implemented') }, {
    response: { 200: 'FormResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves all the forms.',
      operationId: 'retrieveFormsWithId',
    },
  })
  .post('/api/form', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FormRequest',
    response: { 200: 'FormResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a form.  You can optionally specify an Id for the form, if not provided one will be generated.',
      operationId: 'createForm',
    },
  })
  .get('/api/form/field', () => { throw new Error('Not implemented') }, {
    response: { 200: 'FormFieldResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves all the forms fields',
      operationId: 'retrieveFormFieldsWithId',
    },
  })
  .post('/api/form/field', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FormFieldRequest',
    response: { 200: 'FormFieldResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a form field.  You can optionally specify an Id for the form, if not provided one will be generated.',
      operationId: 'createFormField',
    },
  })
  .get('/api/form/field/:fieldId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveFormFieldWithIdParams,
    response: { 200: 'FormFieldResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves the form field with the given Id.',
      operationId: 'retrieveFormFieldWithId',
    },
  })
  .put('/api/form/field/:fieldId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateFormFieldWithIdParams,
    body: 'FormFieldRequest',
    response: { 200: 'FormFieldResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the form field with the given Id.',
      operationId: 'updateFormFieldWithId',
    },
  })
  .post('/api/form/field/:fieldId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createFormFieldWithIdParams,
    body: 'FormFieldRequest',
    response: { 200: 'FormFieldResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a form field.  You can optionally specify an Id for the form, if not provided one will be generated.',
      operationId: 'createFormFieldWithId',
    },
  })
  .delete('/api/form/field/:fieldId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteFormFieldWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the form field for the given Id.',
      operationId: 'deleteFormFieldWithId',
    },
  })
  .patch('/api/form/field/:fieldId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchFormFieldWithIdParams,
    body: 'FormFieldRequest',
    response: { 200: 'FormFieldResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Patches the form field with the given Id.',
      operationId: 'patchFormFieldWithId',
    },
  })
  .get('/api/form/:formId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveFormWithIdParams,
    response: { 200: 'FormResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves the form with the given Id.',
      operationId: 'retrieveFormWithId',
    },
  })
  .put('/api/form/:formId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateFormWithIdParams,
    body: 'FormRequest',
    response: { 200: 'FormResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the form with the given Id.',
      operationId: 'updateFormWithId',
    },
  })
  .post('/api/form/:formId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createFormWithIdParams,
    body: 'FormRequest',
    response: { 200: 'FormResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a form.  You can optionally specify an Id for the form, if not provided one will be generated.',
      operationId: 'createFormWithId',
    },
  })
  .delete('/api/form/:formId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteFormWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the form for the given Id.',
      operationId: 'deleteFormWithId',
    },
  })
  .patch('/api/form/:formId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchFormWithIdParams,
    body: 'FormRequest',
    response: { 200: 'FormResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Patches the form with the given Id.',
      operationId: 'patchFormWithId',
    },
  })
  .get('/api/group', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.retrieveGroupsWithIdHeaders,
    response: { 200: 'GroupResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves all the groups.',
      operationId: 'retrieveGroupsWithId',
    },
  })
  .post('/api/group', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createGroupHeaders,
    body: 'GroupRequest',
    response: { 200: 'GroupResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a group. You can optionally specify an Id for the group, if not provided one will be generated.',
      operationId: 'createGroup',
    },
  })
  .put('/api/group/member', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MemberRequest',
    response: { 200: 'MemberResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Creates a member in a group.',
      operationId: 'updateGroupMembersWithId',
    },
  })
  .post('/api/group/member', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MemberRequest',
    response: { 200: 'MemberResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Creates a member in a group.',
      operationId: 'createGroupMembersWithId',
    },
  })
  .delete('/api/group/member', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MemberDeleteRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Removes users as members of a group.',
      operationId: 'deleteGroupMembersWithId',
    },
  })
  .post('/api/group/member/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupMemberSearchRequest',
    response: { 200: 'GroupMemberSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches group members with the specified criteria and pagination.',
      operationId: 'searchGroupMembersWithId',
    },
  })
  .post('/api/group/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupSearchRequest',
    response: { 200: 'GroupSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches groups with the specified criteria and pagination.',
      operationId: 'searchGroupsWithId',
    },
  })
  .get('/api/group/:groupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveGroupWithIdParams,
    headers: ApiModel.retrieveGroupWithIdHeaders,
    response: { 200: 'GroupResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the group for the given Id.',
      operationId: 'retrieveGroupWithId',
    },
  })
  .put('/api/group/:groupId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupWithIdParams,
    headers: ApiModel.updateGroupWithIdHeaders,
    body: 'GroupRequest',
    response: { 200: 'GroupResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the group with the given Id.',
      operationId: 'updateGroupWithId',
    },
  })
  .post('/api/group/:groupId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupWithIdParams,
    headers: ApiModel.createGroupWithIdHeaders,
    body: 'GroupRequest',
    response: { 200: 'GroupResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a group. You can optionally specify an Id for the group, if not provided one will be generated.',
      operationId: 'createGroupWithId',
    },
  })
  .delete('/api/group/:groupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupWithIdParams,
    headers: ApiModel.deleteGroupWithIdHeaders,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the group for the given Id.',
      operationId: 'deleteGroupWithId',
    },
  })
  .patch('/api/group/:groupId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchGroupWithIdParams,
    headers: ApiModel.patchGroupWithIdHeaders,
    body: 'GroupRequest',
    response: { 200: 'GroupResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the group with the given Id.',
      operationId: 'patchGroupWithId',
    },
  })
  .get('/api/health', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the FusionAuth system health. This API will return 200 if the system is healthy, and 500 if the system is un-healthy.',
      operationId: 'retrieveSystemHealthWithId',
    },
  })
  .get('/api/identity-provider', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveIdentityProviderByTypeWithIdQuery,
    response: { 200: 'IdentityProviderResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieves one or more identity provider for the given type. For types such as Google, Facebook, Twitter and LinkedIn, only a single  identity provider can exist. For types such as OpenID Connect and SAMLv2 more than one identity provider can be configured so this request  may return multiple identity providers.',
      operationId: 'retrieveIdentityProviderByTypeWithId',
    },
  })
  .post('/api/identity-provider', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdentityProviderRequest',
    response: { 200: 'IdentityProviderResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an identity provider. You can optionally specify an Id for the identity provider, if not provided one will be generated.',
      operationId: 'createIdentityProvider',
    },
  })
  .get('/api/identity-provider/link', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveIdentityProviderLinkQuery,
    response: { 200: 'IdentityProviderLinkResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieve all Identity Provider users (links) for the user. Specify the optional identityProviderId to retrieve links for a particular IdP. OR Retrieve a single Identity Provider user (link).',
      operationId: 'retrieveIdentityProviderLink',
    },
  })
  .post('/api/identity-provider/link', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdentityProviderLinkRequest',
    response: { 200: 'IdentityProviderLinkResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Link an external user from a 3rd party identity provider to a FusionAuth user.',
      operationId: 'createUserLinkWithId',
    },
  })
  .delete('/api/identity-provider/link', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteUserLinkWithIdQuery,
    response: { 200: 'IdentityProviderLinkResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Remove an existing link that has been made from a 3rd party identity provider to a FusionAuth user.',
      operationId: 'deleteUserLinkWithId',
    },
  })
  .get('/api/identity-provider/link/pending/:pendingLinkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrievePendingLinkWithIdParams,
    query: ApiModel.retrievePendingLinkWithIdQuery,
    response: { 200: 'IdentityProviderPendingLinkResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieve a pending identity provider link. This is useful to validate a pending link and retrieve meta-data about the identity provider link.',
      operationId: 'retrievePendingLinkWithId',
    },
  })
  .post('/api/identity-provider/login', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.identityProviderLoginWithIdHeaders,
    body: 'IdentityProviderLoginRequest',
    response: { 200: 'LoginResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Handles login via third-parties including Social login, external OAuth and OpenID Connect, and other login systems.',
      operationId: 'identityProviderLoginWithId',
    },
  })
  .get('/api/identity-provider/lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveIdentityProviderLookupQuery,
    response: { 200: 'LookupResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the identity provider for the given domain and tenantId. A 200 response code indicates the domain is managed by a registered identity provider. A 404 indicates the domain is not managed. OR Retrieves any global identity providers for the given domain. A 200 response code indicates the domain is managed by a registered identity provider. A 404 indicates the domain is not managed.',
      operationId: 'retrieveIdentityProviderLookup',
    },
  })
  .get('/api/identity-provider/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchIdentityProvidersByParametersWithIdQuery,
    response: { 200: 'IdentityProviderSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches identity providers with the specified criteria and pagination.',
      operationId: 'searchIdentityProvidersByParametersWithId',
    },
  })
  .post('/api/identity-provider/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdentityProviderSearchRequest',
    response: { 200: 'IdentityProviderSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches identity providers with the specified criteria and pagination.',
      operationId: 'searchIdentityProvidersWithId',
    },
  })
  .post('/api/identity-provider/start', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdentityProviderStartLoginRequest',
    response: { 200: 'IdentityProviderStartLoginResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Begins a login request for a 3rd party login that requires user interaction such as HYPR.',
      operationId: 'startIdentityProviderLoginWithId',
    },
  })
  .get('/api/identity-provider/test', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveIdentityProviderConnectionTestResultsWithIdQuery,
    response: { 200: 'IdentityProviderConnectionTestResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the results for an identity provider connection test.',
      operationId: 'retrieveIdentityProviderConnectionTestResultsWithId',
    },
  })
  .post('/api/identity-provider/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdentityProviderConnectionTestRequest',
    response: { 200: 'IdentityProviderConnectionTestResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Begins an identity provider connection test.',
      operationId: 'startIdentityProviderConnectionTestWithId',
    },
  })
  .get('/api/identity-provider/:identityProviderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveIdentityProviderWithIdParams,
    response: { 200: 'IdentityProviderResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieves the identity provider for the given Id or all the identity providers if the Id is null.',
      operationId: 'retrieveIdentityProviderWithId',
    },
  })
  .put('/api/identity-provider/:identityProviderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateIdentityProviderWithIdParams,
    body: 'IdentityProviderRequest',
    response: { 200: 'IdentityProviderResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the identity provider with the given Id.',
      operationId: 'updateIdentityProviderWithId',
    },
  })
  .post('/api/identity-provider/:identityProviderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createIdentityProviderWithIdParams,
    body: 'IdentityProviderRequest',
    response: { 200: 'IdentityProviderResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an identity provider. You can optionally specify an Id for the identity provider, if not provided one will be generated.',
      operationId: 'createIdentityProviderWithId',
    },
  })
  .delete('/api/identity-provider/:identityProviderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteIdentityProviderWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the identity provider for the given Id.',
      operationId: 'deleteIdentityProviderWithId',
    },
  })
  .patch('/api/identity-provider/:identityProviderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchIdentityProviderWithIdParams,
    body: 'IdentityProviderRequest',
    response: { 200: 'IdentityProviderResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the identity provider with the given Id.',
      operationId: 'patchIdentityProviderWithId',
    },
  })
  .post('/api/identity/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VerifyRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Administratively verify a user identity.',
      operationId: 'verifyIdentityWithId',
    },
  })
  .post('/api/identity/verify/complete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VerifyCompleteRequest',
    response: { 200: 'VerifyCompleteResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Completes verification of an identity using verification codes from the Verify Start API.',
      operationId: 'completeVerifyIdentityWithId',
    },
  })
  .post('/api/identity/verify/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VerifySendRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Send a verification code using the appropriate transport for the identity type being verified.',
      operationId: 'sendVerifyIdentityWithId',
    },
  })
  .post('/api/identity/verify/start', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VerifyStartRequest',
    response: { 200: 'VerifyStartResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Start a verification of an identity by generating a code. This code can be sent to the User using the Verify Send API Verification Code API or using a mechanism outside of FusionAuth. The verification is completed by using the Verify Complete API with this code.',
      operationId: 'startVerifyIdentityWithId',
    },
  })
  .get('/api/integration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IntegrationResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves the available integrations.',
      operationId: 'retrieveIntegrationWithId',
    },
  })
  .put('/api/integration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IntegrationRequest',
    response: { 200: 'IntegrationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the available integrations.',
      operationId: 'updateIntegrationsWithId',
    },
  })
  .patch('/api/integration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IntegrationRequest',
    response: { 200: 'IntegrationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the available integrations.',
      operationId: 'patchIntegrationsWithId',
    },
  })
  .post('/api/ip-acl', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPAccessControlListRequest',
    response: { 200: 'IPAccessControlListResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an IP Access Control List. You can optionally specify an Id on this create request, if one is not provided one will be generated.',
      operationId: 'createIPAccessControlList',
    },
  })
  .get('/api/ip-acl/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchIPAccessControlListsByParametersWithIdQuery,
    response: { 200: 'IPAccessControlListSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches IP access control lists with the specified criteria and pagination.',
      operationId: 'searchIPAccessControlListsByParametersWithId',
    },
  })
  .post('/api/ip-acl/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPAccessControlListSearchRequest',
    response: { 200: 'IPAccessControlListSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Searches the IP Access Control Lists with the specified criteria and pagination.',
      operationId: 'searchIPAccessControlListsWithId',
    },
  })
  .put('/api/ip-acl/:ipAccessControlListId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateIPAccessControlListWithIdParams,
    body: 'IPAccessControlListRequest',
    response: { 200: 'IPAccessControlListResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the IP Access Control List with the given Id.',
      operationId: 'updateIPAccessControlListWithId',
    },
  })
  .post('/api/ip-acl/:ipAccessControlListId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createIPAccessControlListWithIdParams,
    body: 'IPAccessControlListRequest',
    response: { 200: 'IPAccessControlListResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an IP Access Control List. You can optionally specify an Id on this create request, if one is not provided one will be generated.',
      operationId: 'createIPAccessControlListWithId',
    },
  })
  .patch('/api/ip-acl/:ipAccessControlListId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchIPAccessControlListWithIdParams,
    body: 'IPAccessControlListRequest',
    response: { 200: 'IPAccessControlListResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Update the IP Access Control List with the given Id.',
      operationId: 'patchIPAccessControlListWithId',
    },
  })
  .get('/api/ip-acl/:ipAccessControlListId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveIPAccessControlListWithIdParams,
    response: { 200: 'IPAccessControlListResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves the IP Access Control List with the given Id.',
      operationId: 'retrieveIPAccessControlListWithId',
    },
  })
  .delete('/api/ip-acl/:ipAccessControlListId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteIPAccessControlListWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the IP Access Control List for the given Id.',
      operationId: 'deleteIPAccessControlListWithId',
    },
  })
  .get('/api/jwt/issue', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.issueJWTWithIdQuery,
    response: { 200: 'IssueResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Issue a new access token (JWT) for the requested Application after ensuring the provided JWT is valid. A valid access token is properly signed and not expired. <p> This API may be used in an SSO configuration to issue new tokens for another application after the user has obtained a valid token from authentication.',
      operationId: 'issueJWTWithId',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/api/jwt/public-key', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveJwtPublicKeyQuery,
    response: { 200: 'PublicKeyResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the Public Key configured for verifying the JSON Web Tokens (JWT) issued by the Login API by the Application Id. OR Retrieves the Public Key configured for verifying JSON Web Tokens (JWT) by the key Id (kid).',
      operationId: 'retrieveJwtPublicKey',
    },
  })
  .post('/api/jwt/reconcile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdentityProviderLoginRequest',
    response: { 200: 'LoginResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Reconcile a User to FusionAuth using JWT issued from another Identity Provider.',
      operationId: 'reconcileJWTWithId',
    },
  })
  .get('/api/jwt/refresh', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveRefreshTokensWithIdQuery,
    response: { 200: 'RefreshTokenResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the refresh tokens that belong to the user with the given Id.',
      operationId: 'retrieveRefreshTokensWithId',
    },
  })
  .post('/api/jwt/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefreshRequest',
    response: { 200: 'JWTRefreshResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Exchange a refresh token for a new JWT.',
      operationId: 'exchangeRefreshTokenForJWTWithId',
    },
  })
  .delete('/api/jwt/refresh', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteJwtRefreshQuery,
    body: 'RefreshTokenRevokeRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        "Revokes refresh tokens using the information in the JSON body. The handling for this method is the same as the revokeRefreshToken method and is based on the information you provide in the RefreshDeleteRequest object. See that method for additional information. OR Revoke all refresh tokens that belong to a user by user Id for a specific application by applicationId. OR Revoke all refresh tokens that belong to a user by user Id. OR Revoke all refresh tokens that belong to an application by applicationId. OR Revokes a single refresh token by using the actual refresh token value. This refresh token value is sensitive, so  be careful with this API request. OR Revokes refresh tokens.  Usage examples:   - Delete a single refresh token, pass in only the token.       revokeRefreshToken(token)    - Delete all refresh tokens for a user, pass in only the userId.       revokeRefreshToken(null, userId)    - Delete all refresh tokens for a user for a specific application, pass in both the userId and the applicationId.       revokeRefreshToken(null, userId, applicationId)    - Delete all refresh tokens for an application       revokeRefreshToken(null, null, applicationId)  Note: <code>null</code> may be handled differently depending upon the programming language.  See also: (method names may vary by language... but you'll figure it out)   - revokeRefreshTokenById  - revokeRefreshTokenByToken  - revokeRefreshTokensByUserId  - revokeRefreshTokensByApplicationId  - revokeRefreshTokensByUserIdForApplication",
      operationId: 'deleteJwtRefresh',
    },
  })
  .get('/api/jwt/refresh/:tokenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveRefreshTokenByIdWithIdParams,
    response: { 200: 'RefreshTokenResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieves a single refresh token by unique Id. This is not the same thing as the string value of the refresh token. If you have that, you already have what you need.',
      operationId: 'retrieveRefreshTokenByIdWithId',
    },
  })
  .delete('/api/jwt/refresh/:tokenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.revokeRefreshTokenByIdWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Revokes a single refresh token by the unique Id. The unique Id is not sensitive as it cannot be used to obtain another JWT.',
      operationId: 'revokeRefreshTokenByIdWithId',
    },
  })
  .get('/api/jwt/validate', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ValidateResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Validates the provided JWT (encoded JWT string) to ensure the token is valid. A valid access token is properly signed and not expired. <p> This API may be used to verify the JWT as well as decode the encoded JWT into human readable identity claims.',
      operationId: 'validateJWTWithId',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/api/jwt/vend', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JWTVendRequest',
    response: { 200: 'JWTVendResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        "It's a JWT vending machine!  Issue a new access token (JWT) with the provided claims in the request. This JWT is not scoped to a tenant or user, it is a free form  token that will contain what claims you provide. <p> The iat, exp and jti claims will be added by FusionAuth, all other claims must be provided by the caller.  If a TTL is not provided in the request, the TTL will be retrieved from the default Tenant or the Tenant specified on the request either  by way of the X-FusionAuth-TenantId request header, or a tenant scoped API key.",
      operationId: 'vendJWTWithId',
    },
  })
  .get('/api/key', () => { throw new Error('Not implemented') }, {
    response: { 200: 'KeyResponse', default: t.Void() },
    detail: { tags: [], description: 'Retrieves all the keys.', operationId: 'retrieveKeysWithId' },
  })
  .post('/api/key/generate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'KeyRequest',
    response: { 200: 'KeyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Generate a new RSA or EC key pair or an HMAC secret.',
      operationId: 'generateKey',
    },
  })
  .post('/api/key/generate/:keyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.generateKeyWithIdParams,
    body: 'KeyRequest',
    response: { 200: 'KeyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Generate a new RSA or EC key pair or an HMAC secret.',
      operationId: 'generateKeyWithId',
    },
  })
  .post('/api/key/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'KeyRequest',
    response: { 200: 'KeyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Import an existing RSA or EC key pair or an HMAC secret.',
      operationId: 'importKey',
    },
  })
  .post('/api/key/import/:keyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.importKeyWithIdParams,
    body: 'KeyRequest',
    response: { 200: 'KeyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Import an existing RSA or EC key pair or an HMAC secret.',
      operationId: 'importKeyWithId',
    },
  })
  .get('/api/key/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchKeysByParametersWithIdQuery,
    response: { 200: 'KeySearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches keys with the specified criteria and pagination.',
      operationId: 'searchKeysByParametersWithId',
    },
  })
  .post('/api/key/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'KeySearchRequest',
    response: { 200: 'KeySearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches keys with the specified criteria and pagination.',
      operationId: 'searchKeysWithId',
    },
  })
  .get('/api/key/:keyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveKeyWithIdParams,
    response: { 200: 'KeyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the key for the given Id.',
      operationId: 'retrieveKeyWithId',
    },
  })
  .put('/api/key/:keyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateKeyWithIdParams,
    body: 'KeyRequest',
    response: { 200: 'KeyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the key with the given Id.',
      operationId: 'updateKeyWithId',
    },
  })
  .delete('/api/key/:keyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteKeyWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the key for the given Id.',
      operationId: 'deleteKeyWithId',
    },
  })
  .get('/api/lambda', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveLambdasByTypeWithIdQuery,
    response: { 200: 'LambdaResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves all the lambdas for the provided type.',
      operationId: 'retrieveLambdasByTypeWithId',
    },
  })
  .post('/api/lambda', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LambdaRequest',
    response: { 200: 'LambdaResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a Lambda. You can optionally specify an Id for the lambda, if not provided one will be generated.',
      operationId: 'createLambda',
    },
  })
  .post('/api/lambda/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LambdaSearchRequest',
    response: { 200: 'LambdaSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches lambdas with the specified criteria and pagination.',
      operationId: 'searchLambdasWithId',
    },
  })
  .get('/api/lambda/:lambdaId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveLambdaWithIdParams,
    response: { 200: 'LambdaResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the lambda for the given Id.',
      operationId: 'retrieveLambdaWithId',
    },
  })
  .put('/api/lambda/:lambdaId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLambdaWithIdParams,
    body: 'LambdaRequest',
    response: { 200: 'LambdaResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the lambda with the given Id.',
      operationId: 'updateLambdaWithId',
    },
  })
  .post('/api/lambda/:lambdaId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createLambdaWithIdParams,
    body: 'LambdaRequest',
    response: { 200: 'LambdaResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a Lambda. You can optionally specify an Id for the lambda, if not provided one will be generated.',
      operationId: 'createLambdaWithId',
    },
  })
  .delete('/api/lambda/:lambdaId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteLambdaWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the lambda for the given Id.',
      operationId: 'deleteLambdaWithId',
    },
  })
  .patch('/api/lambda/:lambdaId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchLambdaWithIdParams,
    body: 'LambdaRequest',
    response: { 200: 'LambdaResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the lambda with the given Id.',
      operationId: 'patchLambdaWithId',
    },
  })
  .put('/api/login', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.loginPingWithRequestWithIdHeaders,
    body: 'LoginPingRequest',
    response: { 200: 'LoginResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        "Sends a ping to FusionAuth indicating that the user was automatically logged into an application. When using FusionAuth's SSO or your own, you should call this if the user is already logged in centrally, but accesses an application where they no longer have a session. This helps correctly track login counts, times and helps with reporting.",
      operationId: 'loginPingWithRequestWithId',
    },
  })
  .post('/api/login', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.loginWithIdHeaders,
    body: 'LoginRequest',
    response: { 200: 'LoginResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Authenticates a user to FusionAuth.   This API optionally requires an API key. See <code>Application.loginConfiguration.requireAuthentication</code>.',
      operationId: 'loginWithId',
    },
  })
  .put('/api/login/:userId/:applicationId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.loginPingWithIdParams,
    query: ApiModel.loginPingWithIdQuery,
    headers: ApiModel.loginPingWithIdHeaders,
    response: { 200: 'LoginResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        "Sends a ping to FusionAuth indicating that the user was automatically logged into an application. When using FusionAuth's SSO or your own, you should call this if the user is already logged in centrally, but accesses an application where they no longer have a session. This helps correctly track login counts, times and helps with reporting.",
      operationId: 'loginPingWithId',
    },
  })
  .post('/api/logout', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.createLogoutQuery,
    body: 'LogoutRequest',
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description:
        'The Logout API is intended to be used to remove the refresh token and access token cookies if they exist on the client and revoke the refresh token stored. This API takes the refresh token in the JSON body. OR The Logout API is intended to be used to remove the refresh token and access token cookies if they exist on the client and revoke the refresh token stored. This API does nothing if the request does not contain an access token or refresh token cookies.',
      operationId: 'createLogout',
    },
  })
  .get('/api/message/template', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MessageTemplateResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        "Retrieves the message template for the given Id. If you don't specify the Id, this will return all the message templates.",
      operationId: 'retrieveMessageTemplate',
    },
  })
  .post('/api/message/template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessageTemplateRequest',
    response: { 200: 'MessageTemplateResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an message template. You can optionally specify an Id for the template, if not provided one will be generated.',
      operationId: 'createMessageTemplate',
    },
  })
  .post('/api/message/template/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PreviewMessageTemplateRequest',
    response: { 200: 'PreviewMessageTemplateResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a preview of the message template provided in the request, normalized to a given locale.',
      operationId: 'retrieveMessageTemplatePreviewWithId',
    },
  })
  .get('/api/message/template/:messageTemplateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveMessageTemplateWithIdParams,
    response: { 200: 'MessageTemplateResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        "Retrieves the message template for the given Id. If you don't specify the Id, this will return all the message templates.",
      operationId: 'retrieveMessageTemplateWithId',
    },
  })
  .put('/api/message/template/:messageTemplateId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateMessageTemplateWithIdParams,
    body: 'MessageTemplateRequest',
    response: { 200: 'MessageTemplateResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the message template with the given Id.',
      operationId: 'updateMessageTemplateWithId',
    },
  })
  .post('/api/message/template/:messageTemplateId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createMessageTemplateWithIdParams,
    body: 'MessageTemplateRequest',
    response: { 200: 'MessageTemplateResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an message template. You can optionally specify an Id for the template, if not provided one will be generated.',
      operationId: 'createMessageTemplateWithId',
    },
  })
  .delete('/api/message/template/:messageTemplateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteMessageTemplateWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the message template for the given Id.',
      operationId: 'deleteMessageTemplateWithId',
    },
  })
  .patch('/api/message/template/:messageTemplateId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchMessageTemplateWithIdParams,
    body: 'MessageTemplateRequest',
    response: { 200: 'MessageTemplateResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the message template with the given Id.',
      operationId: 'patchMessageTemplateWithId',
    },
  })
  .get('/api/messenger', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MessengerResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves all the messengers.',
      operationId: 'retrieveMessengersWithId',
    },
  })
  .post('/api/messenger', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessengerRequest',
    response: { 200: 'MessengerResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a messenger.  You can optionally specify an Id for the messenger, if not provided one will be generated.',
      operationId: 'createMessenger',
    },
  })
  .get('/api/messenger/:messengerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveMessengerWithIdParams,
    response: { 200: 'MessengerResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves the messenger with the given Id.',
      operationId: 'retrieveMessengerWithId',
    },
  })
  .put('/api/messenger/:messengerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateMessengerWithIdParams,
    body: 'MessengerRequest',
    response: { 200: 'MessengerResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the messenger with the given Id.',
      operationId: 'updateMessengerWithId',
    },
  })
  .post('/api/messenger/:messengerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createMessengerWithIdParams,
    body: 'MessengerRequest',
    response: { 200: 'MessengerResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a messenger.  You can optionally specify an Id for the messenger, if not provided one will be generated.',
      operationId: 'createMessengerWithId',
    },
  })
  .delete('/api/messenger/:messengerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteMessengerWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the messenger for the given Id.',
      operationId: 'deleteMessengerWithId',
    },
  })
  .patch('/api/messenger/:messengerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchMessengerWithIdParams,
    body: 'MessengerRequest',
    response: { 200: 'MessengerResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the messenger with the given Id.',
      operationId: 'patchMessengerWithId',
    },
  })
  .post('/api/passwordless/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordlessLoginRequest',
    response: { 200: 'LoginResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Complete a login request using a passwordless code',
      operationId: 'passwordlessLoginWithId',
    },
  })
  .post('/api/passwordless/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordlessSendRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Send a passwordless authentication code in an email to complete login.',
      operationId: 'sendPasswordlessCodeWithId',
    },
  })
  .post('/api/passwordless/start', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordlessStartRequest',
    response: { 200: 'PasswordlessStartResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Start a passwordless login request by generating a passwordless code. This code can be sent to the User using the Send Passwordless Code API or using a mechanism outside of FusionAuth. The passwordless login is completed by using the Passwordless Login API with this code.',
      operationId: 'startPasswordlessLoginWithId',
    },
  })
  .get('/api/reactor', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ReactorResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves the FusionAuth Reactor status.',
      operationId: 'retrieveReactorStatusWithId',
    },
  })
  .put('/api/reactor', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Regenerates any keys that are used by the FusionAuth Reactor.',
      operationId: 'regenerateReactorKeysWithId',
    },
  })
  .post('/api/reactor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReactorRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Activates the FusionAuth Reactor using a license Id and optionally a license text (for air-gapped deployments)',
      operationId: 'activateReactorWithId',
    },
  })
  .delete('/api/reactor', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Deactivates the FusionAuth Reactor.',
      operationId: 'deactivateReactorWithId',
    },
  })
  .get('/api/reactor/metrics', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ReactorMetricsResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves the FusionAuth Reactor metrics.',
      operationId: 'retrieveReactorMetricsWithId',
    },
  })
  .get('/api/report/daily-active-user', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveDailyActiveReportWithIdQuery,
    response: { 200: 'DailyActiveUserReportResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieves the daily active user report between the two instants. If you specify an application Id, it will only return the daily active counts for that application.',
      operationId: 'retrieveDailyActiveReportWithId',
    },
  })
  .get('/api/report/login', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveReportLoginQuery,
    response: { 200: 'LoginReportResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieves the login report between the two instants for a particular user by login Id, using specific loginIdTypes. If you specify an application id, it will only return the login counts for that application. OR Retrieves the login report between the two instants for a particular user by login Id. If you specify an application Id, it will only return the login counts for that application. OR Retrieves the login report between the two instants for a particular user by Id. If you specify an application Id, it will only return the login counts for that application. OR Retrieves the login report between the two instants. If you specify an application Id, it will only return the login counts for that application.',
      operationId: 'retrieveReportLogin',
    },
  })
  .get('/api/report/monthly-active-user', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveMonthlyActiveReportWithIdQuery,
    response: { 200: 'MonthlyActiveUserReportResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieves the monthly active user report between the two instants. If you specify an application Id, it will only return the monthly active counts for that application.',
      operationId: 'retrieveMonthlyActiveReportWithId',
    },
  })
  .get('/api/report/registration', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveRegistrationReportWithIdQuery,
    response: { 200: 'RegistrationReportResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieves the registration report between the two instants. If you specify an application Id, it will only return the registration counts for that application.',
      operationId: 'retrieveRegistrationReportWithId',
    },
  })
  .get('/api/report/totals', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveTotalReportWithExcludesWithIdQuery,
    response: { 200: 'TotalsReportResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the totals report. This allows excluding applicationTotals from the report. An empty list will include the applicationTotals.',
      operationId: 'retrieveTotalReportWithExcludesWithId',
    },
  })
  .get('/api/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StatusResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the FusionAuth system status. This request is anonymous and does not require an API key. When an API key is not provided the response will contain a single value in the JSON response indicating the current health check.',
      operationId: 'retrieveSystemStatusWithId',
    },
  })
  .get('/api/system-configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemConfigurationResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves the system configuration.',
      operationId: 'retrieveSystemConfigurationWithId',
    },
  })
  .put('/api/system-configuration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SystemConfigurationRequest',
    response: { 200: 'SystemConfigurationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the system configuration.',
      operationId: 'updateSystemConfigurationWithId',
    },
  })
  .patch('/api/system-configuration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SystemConfigurationRequest',
    response: { 200: 'SystemConfigurationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the system configuration.',
      operationId: 'patchSystemConfigurationWithId',
    },
  })
  .post('/api/system/audit-log', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuditLogRequest',
    response: { 200: 'AuditLogResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates an audit log with the message and user name (usually an email). Audit logs should be written anytime you make changes to the FusionAuth database. When using the FusionAuth App web interface, any changes are automatically written to the audit log. However, if you are accessing the API, you must write the audit logs yourself.',
      operationId: 'createAuditLogWithId',
    },
  })
  .post('/api/system/audit-log/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuditLogSearchRequest',
    response: { 200: 'AuditLogSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches the audit logs with the specified criteria and pagination.',
      operationId: 'searchAuditLogsWithId',
    },
  })
  .get('/api/system/audit-log/:auditLogId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveAuditLogWithIdParams,
    response: { 200: 'AuditLogResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves a single audit log for the given Id.',
      operationId: 'retrieveAuditLogWithId',
    },
  })
  .post('/api/system/event-log/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventLogSearchRequest',
    response: { 200: 'EventLogSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches the event logs with the specified criteria and pagination.',
      operationId: 'searchEventLogsWithId',
    },
  })
  .get('/api/system/event-log/:eventLogId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveEventLogWithIdParams,
    response: { 200: 'EventLogResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves a single event log for the given Id.',
      operationId: 'retrieveEventLogWithId',
    },
  })
  .post('/api/system/login-record/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoginRecordSearchRequest',
    response: { 200: 'LoginRecordSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches the login records with the specified criteria and pagination.',
      operationId: 'searchLoginRecordsWithId',
    },
  })
  .get('/api/system/reindex', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieve the status of a re-index process. A status code of 200 indicates the re-index is in progress, a status code of   404 indicates no re-index is in progress.',
      operationId: 'retrieveReindexStatusWithId',
    },
  })
  .post('/api/system/reindex', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReindexRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Requests Elasticsearch to delete and rebuild the index for FusionAuth users or entities. Be very careful when running this request as it will  increase the CPU and I/O load on your database until the operation completes. Generally speaking you do not ever need to run this operation unless  instructed by FusionAuth support, or if you are migrating a database another system and you are not brining along the Elasticsearch index.   You have been warned.',
      operationId: 'reindexWithId',
    },
  })
  .get('/api/system/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VersionResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the FusionAuth version string.',
      operationId: 'retrieveVersionWithId',
    },
  })
  .get('/api/system/webhook-attempt-log/:webhookAttemptLogId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveWebhookAttemptLogWithIdParams,
    response: { 200: 'WebhookAttemptLogResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves a single webhook attempt log for the given Id.',
      operationId: 'retrieveWebhookAttemptLogWithId',
    },
  })
  .post('/api/system/webhook-event-log/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookEventLogSearchRequest',
    response: { 200: 'WebhookEventLogSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches the webhook event logs with the specified criteria and pagination.',
      operationId: 'searchWebhookEventLogsWithId',
    },
  })
  .get('/api/system/webhook-event-log/:webhookEventLogId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveWebhookEventLogWithIdParams,
    response: { 200: 'WebhookEventLogResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves a single webhook event log for the given Id.',
      operationId: 'retrieveWebhookEventLogWithId',
    },
  })
  .get('/api/tenant', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.retrieveTenantsWithIdHeaders,
    response: { 200: 'TenantResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves all the tenants.',
      operationId: 'retrieveTenantsWithId',
    },
  })
  .post('/api/tenant', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createTenantHeaders,
    body: 'TenantRequest',
    response: { 200: 'TenantResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a tenant. You can optionally specify an Id for the tenant, if not provided one will be generated.',
      operationId: 'createTenant',
    },
  })
  .get('/api/tenant-manager', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TenantManagerConfigurationResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves the Tenant Manager configuration.',
      operationId: 'retrieveTenantManagerConfigurationWithId',
    },
  })
  .put('/api/tenant-manager', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TenantManagerConfigurationRequest',
    response: { 200: 'TenantManagerConfigurationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the Tenant Manager configuration.',
      operationId: 'updateTenantManagerConfigurationWithId',
    },
  })
  .patch('/api/tenant-manager', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TenantManagerConfigurationRequest',
    response: { 200: 'TenantManagerConfigurationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the Tenant Manager configuration.',
      operationId: 'patchTenantManagerConfigurationWithId',
    },
  })
  .put('/api/tenant-manager/identity-provider/:type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateTenantManagerIdentityProviderTypeConfigurationWithIdParams,
    body: 'TenantManagerIdentityProviderTypeConfigurationRequest',
    response: { 200: 'TenantManagerIdentityProviderTypeConfigurationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Updates the tenant manager identity provider type configuration for the given identity provider type.',
      operationId: 'updateTenantManagerIdentityProviderTypeConfigurationWithId',
    },
  })
  .post('/api/tenant-manager/identity-provider/:type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createTenantManagerIdentityProviderTypeConfigurationWithIdParams,
    body: 'TenantManagerIdentityProviderTypeConfigurationRequest',
    response: { 200: 'TenantManagerIdentityProviderTypeConfigurationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a tenant manager identity provider type configuration for the given identity provider type.',
      operationId: 'createTenantManagerIdentityProviderTypeConfigurationWithId',
    },
  })
  .delete('/api/tenant-manager/identity-provider/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteTenantManagerIdentityProviderTypeConfigurationWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Deletes the tenant manager identity provider type configuration for the given identity provider type.',
      operationId: 'deleteTenantManagerIdentityProviderTypeConfigurationWithId',
    },
  })
  .patch('/api/tenant-manager/identity-provider/:type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchTenantManagerIdentityProviderTypeConfigurationWithIdParams,
    body: 'TenantManagerIdentityProviderTypeConfigurationRequest',
    response: { 200: 'TenantManagerIdentityProviderTypeConfigurationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Patches the tenant manager identity provider type configuration for the given identity provider type.',
      operationId: 'patchTenantManagerIdentityProviderTypeConfigurationWithId',
    },
  })
  .get('/api/tenant/password-validation-rules', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PasswordValidationRulesResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the password validation rules for a specific tenant. This method requires a tenantId to be provided  through the use of a Tenant scoped API key or an HTTP header X-FusionAuth-TenantId to specify the Tenant Id.  This API does not require an API key.',
      operationId: 'retrievePasswordValidationRulesWithId',
    },
  })
  .get('/api/tenant/password-validation-rules/:tenantId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrievePasswordValidationRulesWithTenantIdWithIdParams,
    response: { 200: 'PasswordValidationRulesResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the password validation rules for a specific tenant.  This API does not require an API key.',
      operationId: 'retrievePasswordValidationRulesWithTenantIdWithId',
    },
  })
  .post('/api/tenant/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TenantSearchRequest',
    response: { 200: 'TenantSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches tenants with the specified criteria and pagination.',
      operationId: 'searchTenantsWithId',
    },
  })
  .get('/api/tenant/:tenantId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveTenantWithIdParams,
    headers: ApiModel.retrieveTenantWithIdHeaders,
    response: { 200: 'TenantResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the tenant for the given Id.',
      operationId: 'retrieveTenantWithId',
    },
  })
  .put('/api/tenant/:tenantId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateTenantWithIdParams,
    headers: ApiModel.updateTenantWithIdHeaders,
    body: 'TenantRequest',
    response: { 200: 'TenantResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the tenant with the given Id.',
      operationId: 'updateTenantWithId',
    },
  })
  .post('/api/tenant/:tenantId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createTenantWithIdParams,
    headers: ApiModel.createTenantWithIdHeaders,
    body: 'TenantRequest',
    response: { 200: 'TenantResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a tenant. You can optionally specify an Id for the tenant, if not provided one will be generated.',
      operationId: 'createTenantWithId',
    },
  })
  .delete('/api/tenant/:tenantId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteTenantWithIdParams,
    query: ApiModel.deleteTenantWithIdQuery,
    headers: ApiModel.deleteTenantWithIdHeaders,
    body: 'TenantDeleteRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Deletes the tenant based on the given request (sent to the API as JSON). This permanently deletes all information, metrics, reports and data associated with the tenant and everything under the tenant (applications, users, etc). OR Deletes the tenant for the given Id asynchronously. This method is helpful if you do not want to wait for the delete operation to complete. OR Deletes the tenant based on the given Id on the URL. This permanently deletes all information, metrics, reports and data associated with the tenant and everything under the tenant (applications, users, etc).',
      operationId: 'deleteTenantWithId',
    },
  })
  .patch('/api/tenant/:tenantId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchTenantWithIdParams,
    headers: ApiModel.patchTenantWithIdHeaders,
    body: 'TenantRequest',
    response: { 200: 'TenantResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the tenant with the given Id.',
      operationId: 'patchTenantWithId',
    },
  })
  .get('/api/theme', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ThemeResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves all the themes.',
      operationId: 'retrieveThemesWithId',
    },
  })
  .post('/api/theme', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ThemeRequest',
    response: { 200: 'ThemeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a Theme. You can optionally specify an Id for the theme, if not provided one will be generated.',
      operationId: 'createTheme',
    },
  })
  .post('/api/theme/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ThemeSearchRequest',
    response: { 200: 'ThemeSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches themes with the specified criteria and pagination.',
      operationId: 'searchThemesWithId',
    },
  })
  .get('/api/theme/:themeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveThemeWithIdParams,
    response: { 200: 'ThemeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the theme for the given Id.',
      operationId: 'retrieveThemeWithId',
    },
  })
  .put('/api/theme/:themeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateThemeWithIdParams,
    body: 'ThemeRequest',
    response: { 200: 'ThemeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the theme with the given Id.',
      operationId: 'updateThemeWithId',
    },
  })
  .post('/api/theme/:themeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createThemeWithIdParams,
    body: 'ThemeRequest',
    response: { 200: 'ThemeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a Theme. You can optionally specify an Id for the theme, if not provided one will be generated.',
      operationId: 'createThemeWithId',
    },
  })
  .delete('/api/theme/:themeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteThemeWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the theme for the given Id.',
      operationId: 'deleteThemeWithId',
    },
  })
  .patch('/api/theme/:themeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchThemeWithIdParams,
    body: 'ThemeRequest',
    response: { 200: 'ThemeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the theme with the given Id.',
      operationId: 'patchThemeWithId',
    },
  })
  .post('/api/two-factor/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TwoFactorLoginRequest',
    response: { 200: 'LoginResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Complete login using a 2FA challenge',
      operationId: 'twoFactorLoginWithId',
    },
  })
  .get('/api/two-factor/secret', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SecretResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Generate a Two Factor secret that can be used to enable Two Factor authentication for a User. The response will contain both the secret and a Base32 encoded form of the secret which can be shown to a User when using a 2 Step Authentication application such as Google Authenticator.',
      operationId: 'generateTwoFactorSecretUsingJWTWithId',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/api/two-factor/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TwoFactorSendRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Send a Two Factor authentication code to assist in setting up Two Factor authentication or disabling.',
      operationId: 'sendTwoFactorCodeForEnableDisableWithId',
    },
  })
  .post('/api/two-factor/send/:twoFactorId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.sendTwoFactorCodeForLoginUsingMethodWithIdParams,
    body: 'TwoFactorSendRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Send a Two Factor authentication code to allow the completion of Two Factor authentication.',
      operationId: 'sendTwoFactorCodeForLoginUsingMethodWithId',
    },
  })
  .post('/api/two-factor/start', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TwoFactorStartRequest',
    response: { 200: 'TwoFactorStartResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Start a Two-Factor login request by generating a two-factor identifier. This code can then be sent to the Two Factor Send  API (/api/two-factor/send)in order to send a one-time use code to a user. You can also use one-time use code returned  to send the code out-of-band. The Two-Factor login is completed by making a request to the Two-Factor Login  API (/api/two-factor/login). with the two-factor identifier and the one-time use code.  This API is intended to allow you to begin a Two-Factor login outside a normal login that originated from the Login API (/api/login).',
      operationId: 'startTwoFactorLoginWithId',
    },
  })
  .post('/api/two-factor/status', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TwoFactorStatusRequest',
    response: { 200: 'TwoFactorStatusResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        "Retrieve a user's two-factor status.  This can be used to see if a user will need to complete a two-factor challenge to complete a login, and optionally identify the state of the two-factor trust across various applications. This operation provides more payload options than retrieveTwoFactorStatus.",
      operationId: 'retrieveTwoFactorStatusWithRequestWithId',
    },
  })
  .get('/api/two-factor/status/:twoFactorTrustId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveTwoFactorStatusWithIdParams,
    query: ApiModel.retrieveTwoFactorStatusWithIdQuery,
    response: { 200: 'TwoFactorStatusResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        "Retrieve a user's two-factor status.  This can be used to see if a user will need to complete a two-factor challenge to complete a login, and optionally identify the state of the two-factor trust across various applications.",
      operationId: 'retrieveTwoFactorStatusWithId',
    },
  })
  .get('/api/user', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveUserQuery,
    headers: ApiModel.retrieveUserHeaders,
    response: { 200: 'UserResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        "Retrieves the user by a verificationId. The intended use of this API is to retrieve a user after the forgot password workflow has been initiated and you may not know the user's email or username. OR Retrieves the user for the given username. OR Retrieves the user for the loginId, using specific loginIdTypes. OR Retrieves the user for the loginId. The loginId can be either the username or the email. OR Retrieves the user for the given email. OR Retrieves the user by a change password Id. The intended use of this API is to retrieve a user after the forgot password workflow has been initiated and you may not know the user's email or username.",
      operationId: 'retrieveUser',
    },
  })
  .post('/api/user', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createUserHeaders,
    body: 'UserRequest',
    response: { 200: 'UserResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a user. You can optionally specify an Id for the user, if not provided one will be generated.',
      operationId: 'createUser',
    },
  })
  .get('/api/user-action', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveUserActionQuery,
    headers: ApiModel.retrieveUserActionHeaders,
    response: { 200: 'UserActionResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the user action for the given Id. If you pass in null for the Id, this will return all the user actions. OR Retrieves all the user actions that are currently inactive.',
      operationId: 'retrieveUserAction',
    },
  })
  .post('/api/user-action', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createUserActionHeaders,
    body: 'UserActionRequest',
    response: { 200: 'UserActionResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a user action. This action cannot be taken on a user until this call successfully returns. Anytime after that the user action can be applied to any user.',
      operationId: 'createUserAction',
    },
  })
  .get('/api/user-action-reason', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserActionReasonResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the user action reason for the given Id. If you pass in null for the Id, this will return all the user action reasons.',
      operationId: 'retrieveUserActionReason',
    },
  })
  .post('/api/user-action-reason', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserActionReasonRequest',
    response: { 200: 'UserActionReasonResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a user reason. This user action reason cannot be used when actioning a user until this call completes successfully. Anytime after that the user action reason can be used.',
      operationId: 'createUserActionReason',
    },
  })
  .get('/api/user-action-reason/:userActionReasonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveUserActionReasonWithIdParams,
    response: { 200: 'UserActionReasonResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the user action reason for the given Id. If you pass in null for the Id, this will return all the user action reasons.',
      operationId: 'retrieveUserActionReasonWithId',
    },
  })
  .put('/api/user-action-reason/:userActionReasonId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateUserActionReasonWithIdParams,
    body: 'UserActionReasonRequest',
    response: { 200: 'UserActionReasonResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the user action reason with the given Id.',
      operationId: 'updateUserActionReasonWithId',
    },
  })
  .post('/api/user-action-reason/:userActionReasonId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createUserActionReasonWithIdParams,
    body: 'UserActionReasonRequest',
    response: { 200: 'UserActionReasonResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a user reason. This user action reason cannot be used when actioning a user until this call completes successfully. Anytime after that the user action reason can be used.',
      operationId: 'createUserActionReasonWithId',
    },
  })
  .delete('/api/user-action-reason/:userActionReasonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteUserActionReasonWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the user action reason for the given Id.',
      operationId: 'deleteUserActionReasonWithId',
    },
  })
  .patch('/api/user-action-reason/:userActionReasonId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchUserActionReasonWithIdParams,
    body: 'UserActionReasonRequest',
    response: { 200: 'UserActionReasonResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the user action reason with the given Id.',
      operationId: 'patchUserActionReasonWithId',
    },
  })
  .get('/api/user-action/:userActionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveUserActionWithIdParams,
    headers: ApiModel.retrieveUserActionWithIdHeaders,
    response: { 200: 'UserActionResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the user action for the given Id. If you pass in null for the Id, this will return all the user actions.',
      operationId: 'retrieveUserActionWithId',
    },
  })
  .put('/api/user-action/:userActionId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateUserActionWithIdParams,
    query: ApiModel.updateUserActionWithIdQuery,
    headers: ApiModel.updateUserActionWithIdHeaders,
    body: 'UserActionRequest',
    response: { 200: 'UserActionResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Updates the user action with the given Id. OR Reactivates the user action with the given Id.',
      operationId: 'updateUserActionWithId',
    },
  })
  .post('/api/user-action/:userActionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createUserActionWithIdParams,
    headers: ApiModel.createUserActionWithIdHeaders,
    body: 'UserActionRequest',
    response: { 200: 'UserActionResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a user action. This action cannot be taken on a user until this call successfully returns. Anytime after that the user action can be applied to any user.',
      operationId: 'createUserActionWithId',
    },
  })
  .delete('/api/user-action/:userActionId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteUserActionWithIdParams,
    query: ApiModel.deleteUserActionWithIdQuery,
    headers: ApiModel.deleteUserActionWithIdHeaders,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Deletes the user action for the given Id. This permanently deletes the user action and also any history and logs of the action being applied to any users. OR Deactivates the user action with the given Id.',
      operationId: 'deleteUserActionWithId',
    },
  })
  .patch('/api/user-action/:userActionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchUserActionWithIdParams,
    headers: ApiModel.patchUserActionWithIdHeaders,
    body: 'UserActionRequest',
    response: { 200: 'UserActionResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the user action with the given Id.',
      operationId: 'patchUserActionWithId',
    },
  })
  .get('/api/user/action', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveUserActioningQuery,
    response: { 200: 'ActionResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieves all the actions for the user with the given Id that are currently inactive. An inactive action means one that is time based and has been canceled or has expired, or is not time based. OR Retrieves all the actions for the user with the given Id that are currently active. An active action means one that is time based and has not been canceled, and has not ended. OR Retrieves all the actions for the user with the given Id that are currently preventing the User from logging in. OR Retrieves all the actions for the user with the given Id. This will return all time based actions that are active, and inactive as well as non-time based actions.',
      operationId: 'retrieveUserActioning',
    },
  })
  .post('/api/user/action', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActionRequest',
    response: { 200: 'ActionResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Takes an action on a user. The user being actioned is called the "actionee" and the user taking the action is called the "actioner". Both user ids are required in the request object.',
      operationId: 'actionUserWithId',
    },
  })
  .get('/api/user/action/:actionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveActionWithIdParams,
    response: { 200: 'ActionResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieves a single action log (the log of a user action that was taken on a user previously) for the given Id.',
      operationId: 'retrieveActionWithId',
    },
  })
  .put('/api/user/action/:actionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.modifyActionWithIdParams,
    body: 'ActionRequest',
    response: { 200: 'ActionResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Modifies a temporal user action by changing the expiration of the action and optionally adding a comment to the action.',
      operationId: 'modifyActionWithId',
    },
  })
  .delete('/api/user/action/:actionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cancelActionWithIdParams,
    body: 'ActionRequest',
    response: { 200: 'ActionResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Cancels the user action.',
      operationId: 'cancelActionWithId',
    },
  })
  .delete('/api/user/bulk', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteUserBulkQuery,
    body: 'UserDeleteRequest',
    response: { 200: 'UserDeleteResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Deletes the users with the given Ids, or users matching the provided JSON query or queryString. The order of preference is Ids, query and then queryString, it is recommended to only provide one of the three for the request.  This method can be used to deactivate or permanently delete (hard-delete) users based upon the hardDelete boolean in the request body. Using the dryRun parameter you may also request the result of the action without actually deleting or deactivating any users. OR Deactivates the users with the given Ids.',
      operationId: 'deleteUserBulk',
    },
  })
  .get('/api/user/change-password', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveUserChangePasswordQuery,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Check to see if the user must obtain a Trust Request Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Request Id by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Request Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Request Id by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Request Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Request Id by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Request Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Request Id by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API.',
      operationId: 'retrieveUserChangePassword',
    },
  })
  .post('/api/user/change-password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChangePasswordRequest',
    response: { 200: 'ChangePasswordResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        "Changes a user's password using their access token (JWT) instead of the changePasswordId A common use case for this method will be if you want to allow the user to change their own password.  Remember to send refreshToken in the request body if you want to get a new refresh token when login using the returned oneTimePassword. OR Changes a user's password using their identity (loginId and password). Using a loginId instead of the changePasswordId bypasses the email verification and allows a password to be changed directly without first calling the #forgotPassword method.",
      operationId: 'createUserChangePassword',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/api/user/change-password/:changePasswordId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveUserChangePasswordWithIdParams,
    query: ApiModel.retrieveUserChangePasswordWithIdQuery,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API.',
      operationId: 'retrieveUserChangePasswordWithId',
    },
  })
  .post('/api/user/change-password/:changePasswordId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.changePasswordWithIdParams,
    body: 'ChangePasswordRequest',
    response: { 200: 'ChangePasswordResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        "Changes a user's password using the change password Id. This usually occurs after an email has been sent to the user and they clicked on a link to reset their password.  As of version 1.32.2, prefer sending the changePasswordId in the request body. To do this, omit the first parameter, and set the value in the request body.",
      operationId: 'changePasswordWithId',
    },
  })
  .post('/api/user/comment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.commentOnUserWithIdHeaders,
    body: 'UserCommentRequest',
    response: { 200: 'UserCommentResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: "Adds a comment to the user's account.",
      operationId: 'commentOnUserWithId',
    },
  })
  .post('/api/user/comment/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserCommentSearchRequest',
    response: { 200: 'UserCommentSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches user comments with the specified criteria and pagination.',
      operationId: 'searchUserCommentsWithId',
    },
  })
  .get('/api/user/comment/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveUserCommentsWithIdParams,
    headers: ApiModel.retrieveUserCommentsWithIdHeaders,
    response: { 200: 'UserCommentResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves all the comments for the user with the given Id.',
      operationId: 'retrieveUserCommentsWithId',
    },
  })
  .get('/api/user/consent', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveUserConsentsWithIdQuery,
    response: { 200: 'UserConsentResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves all the consents for a User.',
      operationId: 'retrieveUserConsentsWithId',
    },
  })
  .post('/api/user/consent', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserConsentRequest',
    response: { 200: 'UserConsentResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Creates a single User consent.',
      operationId: 'createUserConsent',
    },
  })
  .get('/api/user/consent/:userConsentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveUserConsentWithIdParams,
    response: { 200: 'UserConsentResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieve a single User consent by Id.',
      operationId: 'retrieveUserConsentWithId',
    },
  })
  .put('/api/user/consent/:userConsentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateUserConsentWithIdParams,
    body: 'UserConsentRequest',
    response: { 200: 'UserConsentResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates a single User consent by Id.',
      operationId: 'updateUserConsentWithId',
    },
  })
  .post('/api/user/consent/:userConsentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createUserConsentWithIdParams,
    body: 'UserConsentRequest',
    response: { 200: 'UserConsentResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Creates a single User consent.',
      operationId: 'createUserConsentWithId',
    },
  })
  .delete('/api/user/consent/:userConsentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.revokeUserConsentWithIdParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Revokes a single User consent by Id.',
      operationId: 'revokeUserConsentWithId',
    },
  })
  .patch('/api/user/consent/:userConsentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchUserConsentWithIdParams,
    body: 'UserConsentRequest',
    response: { 200: 'UserConsentResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, a single User consent by Id.',
      operationId: 'patchUserConsentWithId',
    },
  })
  .get('/api/user/family', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveFamiliesWithIdQuery,
    headers: ApiModel.retrieveFamiliesWithIdHeaders,
    response: { 200: 'FamilyResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves all the families that a user belongs to.',
      operationId: 'retrieveFamiliesWithId',
    },
  })
  .post('/api/user/family', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createFamilyHeaders,
    body: 'FamilyRequest',
    response: { 200: 'FamilyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a family with the user Id in the request as the owner and sole member of the family. You can optionally specify an Id for the family, if not provided one will be generated.',
      operationId: 'createFamily',
    },
  })
  .get('/api/user/family/pending', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrievePendingChildrenWithIdQuery,
    response: { 200: 'PendingResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves all the children for the given parent email address.',
      operationId: 'retrievePendingChildrenWithId',
    },
  })
  .post('/api/user/family/request', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FamilyEmailRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Sends out an email to a parent that they need to register and create a family or need to log in and add a child to their existing family.',
      operationId: 'sendFamilyRequestEmailWithId',
    },
  })
  .get('/api/user/family/:familyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveFamilyMembersByFamilyIdWithIdParams,
    headers: ApiModel.retrieveFamilyMembersByFamilyIdWithIdHeaders,
    response: { 200: 'FamilyResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves all the members of a family by the unique Family Id.',
      operationId: 'retrieveFamilyMembersByFamilyIdWithId',
    },
  })
  .put('/api/user/family/:familyId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateUserFamilyWithIdParams,
    headers: ApiModel.updateUserFamilyWithIdHeaders,
    body: 'FamilyRequest',
    response: { 200: 'FamilyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Updates a family with a given Id. OR Adds a user to an existing family. The family Id must be specified.',
      operationId: 'updateUserFamilyWithId',
    },
  })
  .post('/api/user/family/:familyId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createFamilyWithIdParams,
    headers: ApiModel.createFamilyWithIdHeaders,
    body: 'FamilyRequest',
    response: { 200: 'FamilyResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a family with the user Id in the request as the owner and sole member of the family. You can optionally specify an Id for the family, if not provided one will be generated.',
      operationId: 'createFamilyWithId',
    },
  })
  .delete('/api/user/family/:familyId/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeUserFromFamilyWithIdParams,
    headers: ApiModel.removeUserFromFamilyWithIdHeaders,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Removes a user from the family with the given Id.',
      operationId: 'removeUserFromFamilyWithId',
    },
  })
  .post('/api/user/forgot-password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ForgotPasswordRequest',
    response: { 200: 'ForgotPasswordResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Begins the forgot password sequence, which kicks off an email to the user so that they can reset their password.',
      operationId: 'forgotPasswordWithId',
    },
  })
  .post('/api/user/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Bulk imports users. This request performs minimal validation and runs batch inserts of users with the expectation that each user does not yet exist and each registration corresponds to an existing FusionAuth Application. This is done to increases the insert performance.  Therefore, if you encounter an error due to a database key violation, the response will likely offer a generic explanation. If you encounter an error, you may optionally enable additional validation to receive a JSON response body with specific validation errors. This will slow the request down but will allow you to identify the cause of the failure. See the validateDbConstraints request parameter.',
      operationId: 'importUsersWithId',
    },
  })
  .get('/api/user/recent-login', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveUserRecentLoginQuery,
    response: { 200: 'RecentLoginResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieves the last number of login records for a user. OR Retrieves the last number of login records.',
      operationId: 'retrieveUserRecentLogin',
    },
  })
  .post('/api/user/refresh-token/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefreshTokenImportRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Bulk imports refresh tokens. This request performs minimal validation and runs batch inserts of refresh tokens with the expectation that each token represents a user that already exists and is registered for the corresponding FusionAuth Application. This is done to increases the insert performance.  Therefore, if you encounter an error due to a database key violation, the response will likely offer a generic explanation. If you encounter an error, you may optionally enable additional validation to receive a JSON response body with specific validation errors. This will slow the request down but will allow you to identify the cause of the failure. See the validateDbConstraints request parameter.',
      operationId: 'importRefreshTokensWithId',
    },
  })
  .post('/api/user/registration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.registerHeaders,
    body: 'RegistrationRequest',
    response: { 200: 'RegistrationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Registers a user for an application. If you provide the User and the UserRegistration object on this request, it will create the user as well as register them for the application. This is called a Full Registration. However, if you only provide the UserRegistration object, then the user must already exist and they will be registered for the application. The user Id can also be provided and it will either be used to look up an existing user or it will be used for the newly created User.',
      operationId: 'register',
    },
  })
  .put('/api/user/registration/:userId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateRegistrationWithIdParams,
    headers: ApiModel.updateRegistrationWithIdHeaders,
    body: 'RegistrationRequest',
    response: { 200: 'RegistrationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Updates the registration for the user with the given Id and the application defined in the request.',
      operationId: 'updateRegistrationWithId',
    },
  })
  .post('/api/user/registration/:userId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.registerWithIdParams,
    headers: ApiModel.registerWithIdHeaders,
    body: 'RegistrationRequest',
    response: { 200: 'RegistrationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Registers a user for an application. If you provide the User and the UserRegistration object on this request, it will create the user as well as register them for the application. This is called a Full Registration. However, if you only provide the UserRegistration object, then the user must already exist and they will be registered for the application. The user Id can also be provided and it will either be used to look up an existing user or it will be used for the newly created User.',
      operationId: 'registerWithId',
    },
  })
  .patch('/api/user/registration/:userId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchRegistrationWithIdParams,
    headers: ApiModel.patchRegistrationWithIdHeaders,
    body: 'RegistrationRequest',
    response: { 200: 'RegistrationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Updates, via PATCH, the registration for the user with the given Id and the application defined in the request.',
      operationId: 'patchRegistrationWithId',
    },
  })
  .get('/api/user/registration/:userId/:applicationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveRegistrationWithIdParams,
    headers: ApiModel.retrieveRegistrationWithIdHeaders,
    response: { 200: 'RegistrationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Retrieves the user registration for the user with the given Id and the given application Id.',
      operationId: 'retrieveRegistrationWithId',
    },
  })
  .delete('/api/user/registration/:userId/:applicationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteUserRegistrationWithIdParams,
    headers: ApiModel.deleteUserRegistrationWithIdHeaders,
    body: 'RegistrationDeleteRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Deletes the user registration for the given user and application along with the given JSON body that contains the event information. OR Deletes the user registration for the given user and application.',
      operationId: 'deleteUserRegistrationWithId',
    },
  })
  .get('/api/user/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchUsersByIdsWithIdQuery,
    response: { 200: 'SearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the users for the given Ids. If any Id is invalid, it is ignored.',
      operationId: 'searchUsersByIdsWithId',
    },
  })
  .put('/api/user/search', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description:
        'Request a refresh of the User search index. This API is not generally necessary and the search index will become consistent in a reasonable amount of time. There may be scenarios where you may wish to manually request an index refresh. One example may be  if you are using the Search API or Delete Tenant API immediately following a User Create etc, you may wish to request a refresh to  ensure the index immediately current before making a query request to the search index.',
      operationId: 'refreshUserSearchIndexWithId',
    },
  })
  .post('/api/user/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchRequest',
    response: { 200: 'SearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the users for the given search criteria and pagination.',
      operationId: 'searchUsersByQueryWithId',
    },
  })
  .get('/api/user/two-factor/recovery-code/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveTwoFactorRecoveryCodesWithIdParams,
    response: { 200: 'TwoFactorRecoveryCodeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieve two-factor recovery codes for a user.',
      operationId: 'retrieveTwoFactorRecoveryCodesWithId',
    },
  })
  .post('/api/user/two-factor/recovery-code/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.generateTwoFactorRecoveryCodesWithIdParams,
    response: { 200: 'TwoFactorRecoveryCodeResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Generate two-factor recovery codes for a user. Generating two-factor recovery codes will invalidate any existing recovery codes.',
      operationId: 'generateTwoFactorRecoveryCodesWithId',
    },
  })
  .put('/api/user/two-factor/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateTwoFactorWithIdParams,
    body: 'TwoFactorUpdateRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the two-factor method for the given user using a JSON body.',
      operationId: 'updateTwoFactorWithId',
    },
  })
  .post('/api/user/two-factor/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.enableTwoFactorWithIdParams,
    body: 'TwoFactorRequest',
    response: { 200: 'TwoFactorResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Enable two-factor authentication for a user.',
      operationId: 'enableTwoFactorWithId',
    },
  })
  .delete('/api/user/two-factor/:userId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteUserTwoFactorWithIdParams,
    query: ApiModel.deleteUserTwoFactorWithIdQuery,
    body: 'TwoFactorDisableRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Disable two-factor authentication for a user using a JSON body rather than URL parameters. OR Disable two-factor authentication for a user.',
      operationId: 'deleteUserTwoFactorWithId',
    },
  })
  .put('/api/user/verify-email', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.updateUserVerifyEmailQuery,
    response: { 200: 'VerifyEmailResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Re-sends the verification email to the user. If the Application has configured a specific email template this will be used instead of the tenant configuration. OR Re-sends the verification email to the user. OR Generate a new Email Verification Id to be used with the Verify Email API. This API will not attempt to send an email to the User. This API may be used to collect the verificationId for use with a third party system.',
      operationId: 'updateUserVerifyEmail',
    },
  })
  .post('/api/user/verify-email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VerifyEmailRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        "Administratively verify a user's email address. Use this method to bypass email verification for the user.  The request body will contain the userId to be verified. An API key is required when sending the userId in the request body. OR Confirms a user's email address.   The request body will contain the verificationId. You may also be required to send a one-time use code based upon your configuration. When  the tenant is configured to gate a user until their email address is verified, this procedures requires two values instead of one.  The verificationId is a high entropy value and the one-time use code is a low entropy value that is easily entered in a user interactive form. The  two values together are able to confirm a user's email address and mark the user's email address as verified.",
      operationId: 'createUserVerifyEmail',
    },
  })
  .put('/api/user/verify-registration', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.updateUserVerifyRegistrationQuery,
    response: { 200: 'VerifyRegistrationResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Re-sends the application registration verification email to the user. OR Generate a new Application Registration Verification Id to be used with the Verify Registration API. This API will not attempt to send an email to the User. This API may be used to collect the verificationId for use with a third party system.',
      operationId: 'updateUserVerifyRegistration',
    },
  })
  .post('/api/user/verify-registration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VerifyRegistrationRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        "Confirms a user's registration.   The request body will contain the verificationId. You may also be required to send a one-time use code based upon your configuration. When  the application is configured to gate a user until their registration is verified, this procedures requires two values instead of one.  The verificationId is a high entropy value and the one-time use code is a low entropy value that is easily entered in a user interactive form. The  two values together are able to confirm a user's registration and mark the user's registration as verified.",
      operationId: 'verifyUserRegistrationWithId',
    },
  })
  .get('/api/user/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveUserWithIdParams,
    headers: ApiModel.retrieveUserWithIdHeaders,
    response: { 200: 'UserResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the user for the given Id.',
      operationId: 'retrieveUserWithId',
    },
  })
  .put('/api/user/:userId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateUserWithIdParams,
    query: ApiModel.updateUserWithIdQuery,
    headers: ApiModel.updateUserWithIdHeaders,
    body: 'UserRequest',
    response: { 200: 'UserResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the user with the given Id. OR Reactivates the user with the given Id.',
      operationId: 'updateUserWithId',
    },
  })
  .post('/api/user/:userId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createUserWithIdParams,
    headers: ApiModel.createUserWithIdHeaders,
    body: 'UserRequest',
    response: { 200: 'UserResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a user. You can optionally specify an Id for the user, if not provided one will be generated.',
      operationId: 'createUserWithId',
    },
  })
  .delete('/api/user/:userId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteUserWithIdParams,
    query: ApiModel.deleteUserWithIdQuery,
    headers: ApiModel.deleteUserWithIdHeaders,
    body: 'UserDeleteSingleRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Deletes the user based on the given request (sent to the API as JSON). This permanently deletes all information, metrics, reports and data associated with the user. OR Deletes the user for the given Id. This permanently deletes all information, metrics, reports and data associated with the user. OR Deactivates the user with the given Id.',
      operationId: 'deleteUserWithId',
    },
  })
  .patch('/api/user/:userId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchUserWithIdParams,
    headers: ApiModel.patchUserWithIdHeaders,
    body: 'UserRequest',
    response: { 200: 'UserResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates, via PATCH, the user with the given Id.',
      operationId: 'patchUserWithId',
    },
  })
  .get('/api/webauthn', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveWebAuthnCredentialsForUserWithIdQuery,
    response: { 200: 'WebAuthnCredentialResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves all WebAuthn credentials for the given user.',
      operationId: 'retrieveWebAuthnCredentialsForUserWithId',
    },
  })
  .delete('/api/webauthn', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteWebAuthnCredentialsForUserWithIdQuery,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes all of the WebAuthn credentials for the given User Id.',
      operationId: 'deleteWebAuthnCredentialsForUserWithId',
    },
  })
  .post('/api/webauthn/assert', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebAuthnLoginRequest',
    response: { 200: 'WebAuthnAssertResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Complete a WebAuthn authentication ceremony by validating the signature against the previously generated challenge without logging the user in',
      operationId: 'completeWebAuthnAssertionWithId',
    },
  })
  .post('/api/webauthn/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebAuthnCredentialImportRequest',
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Import a WebAuthn credential',
      operationId: 'importWebAuthnCredentialWithId',
    },
  })
  .post('/api/webauthn/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebAuthnLoginRequest',
    response: { 200: 'LoginResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Complete a WebAuthn authentication ceremony by validating the signature against the previously generated challenge and then login the user in',
      operationId: 'completeWebAuthnLoginWithId',
    },
  })
  .post('/api/webauthn/register/complete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebAuthnRegisterCompleteRequest',
    response: { 200: 'WebAuthnRegisterCompleteResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Complete a WebAuthn registration ceremony by validating the client request and saving the new credential',
      operationId: 'completeWebAuthnRegistrationWithId',
    },
  })
  .post('/api/webauthn/register/start', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebAuthnRegisterStartRequest',
    response: { 200: 'WebAuthnRegisterStartResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Start a WebAuthn registration ceremony by generating a new challenge for the user',
      operationId: 'startWebAuthnRegistrationWithId',
    },
  })
  .post('/api/webauthn/start', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebAuthnStartRequest',
    response: { 200: 'WebAuthnStartResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Start a WebAuthn authentication ceremony by generating a new challenge for the user',
      operationId: 'startWebAuthnLoginWithId',
    },
  })
  .get('/api/webauthn/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveWebAuthnCredentialWithIdParams,
    response: { 200: 'WebAuthnCredentialResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Retrieves the WebAuthn credential for the given Id.',
      operationId: 'retrieveWebAuthnCredentialWithId',
    },
  })
  .delete('/api/webauthn/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteWebAuthnCredentialWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the WebAuthn credential for the given Id.',
      operationId: 'deleteWebAuthnCredentialWithId',
    },
  })
  .get('/api/webhook', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WebhookResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the webhook for the given Id. If you pass in null for the Id, this will return all the webhooks.',
      operationId: 'retrieveWebhook',
    },
  })
  .post('/api/webhook', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookRequest',
    response: { 200: 'WebhookResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a webhook. You can optionally specify an Id for the webhook, if not provided one will be generated.',
      operationId: 'createWebhook',
    },
  })
  .get('/api/webhook/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchWebhooksByParametersWithIdQuery,
    response: { 200: 'WebhookSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches webhooks with the specified criteria and pagination.',
      operationId: 'searchWebhooksByParametersWithId',
    },
  })
  .post('/api/webhook/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookSearchRequest',
    response: { 200: 'WebhookSearchResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Searches webhooks with the specified criteria and pagination.',
      operationId: 'searchWebhooksWithId',
    },
  })
  .get('/api/webhook/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveWebhookWithIdParams,
    response: { 200: 'WebhookResponse', default: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the webhook for the given Id. If you pass in null for the Id, this will return all the webhooks.',
      operationId: 'retrieveWebhookWithId',
    },
  })
  .put('/api/webhook/:webhookId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateWebhookWithIdParams,
    body: 'WebhookRequest',
    response: { 200: 'WebhookResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Updates the webhook with the given Id.',
      operationId: 'updateWebhookWithId',
    },
  })
  .post('/api/webhook/:webhookId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createWebhookWithIdParams,
    body: 'WebhookRequest',
    response: { 200: 'WebhookResponse', default: 'Errors' },
    detail: {
      tags: [],
      description:
        'Creates a webhook. You can optionally specify an Id for the webhook, if not provided one will be generated.',
      operationId: 'createWebhookWithId',
    },
  })
  .delete('/api/webhook/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteWebhookWithIdParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: [],
      description: 'Deletes the webhook for the given Id.',
      operationId: 'deleteWebhookWithId',
    },
  })
  .patch('/api/webhook/:webhookId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchWebhookWithIdParams,
    body: 'WebhookRequest',
    response: { 200: 'WebhookResponse', default: 'Errors' },
    detail: {
      tags: [],
      description: 'Patches the webhook with the given Id.',
      operationId: 'patchWebhookWithId',
    },
  })
