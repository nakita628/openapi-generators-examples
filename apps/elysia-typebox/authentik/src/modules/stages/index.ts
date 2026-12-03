import { Elysia, t } from 'elysia'
import {
  AccountLockdownStageSchema,
  AccountLockdownStageRequestSchema,
  AuthTypeEnumSchema,
  AuthenticationEnumSchema,
  AuthenticatorAttachmentEnumSchema,
  AuthenticatorDuoStageSchema,
  AuthenticatorDuoStageDeviceImportResponseSchema,
  AuthenticatorDuoStageManualDeviceImportRequestSchema,
  AuthenticatorDuoStageRequestSchema,
  AuthenticatorEmailStageSchema,
  AuthenticatorEmailStageRequestSchema,
  AuthenticatorEndpointGDTCStageSchema,
  AuthenticatorEndpointGDTCStageRequestSchema,
  AuthenticatorSMSStageSchema,
  AuthenticatorSMSStageRequestSchema,
  AuthenticatorStaticStageSchema,
  AuthenticatorStaticStageRequestSchema,
  AuthenticatorTOTPStageSchema,
  AuthenticatorTOTPStageRequestSchema,
  AuthenticatorValidateStageSchema,
  AuthenticatorValidateStageRequestSchema,
  AuthenticatorWebAuthnStageSchema,
  AuthenticatorWebAuthnStageRequestSchema,
  AutocompleteSchema,
  BackendsEnumSchema,
  CaptchaStageSchema,
  CaptchaStageRequestSchema,
  CertAttributeEnumSchema,
  ConnectorSchema,
  ConsentModeEnumSchema,
  ConsentStageSchema,
  ConsentStageRequestSchema,
  ContextualFlowInfoSchema,
  ContextualFlowInfoLayoutEnumSchema,
  DeniedActionEnumSchema,
  DenyStageSchema,
  DenyStageRequestSchema,
  DeviceClassesEnumSchema,
  DigitsEnumSchema,
  DummyStageSchema,
  DummyStageRequestSchema,
  DuoDeviceEnrollmentStatusSchema,
  DuoResponseEnumSchema,
  EmailStageSchema,
  EmailStageRequestSchema,
  EndpointStageSchema,
  EndpointStageRequestSchema,
  ErrorDetailSchema,
  FlowSchema,
  FlowDesignationEnumSchema,
  FlowLayoutEnumSchema,
  FlowMessageSchema,
  FlowMessageLevelEnumSchema,
  FlowSetSchema,
  GenericErrorSchema,
  GeoipBindingEnumSchema,
  IdentificationStageSchema,
  IdentificationStageRequestSchema,
  InvitationSchema,
  InvitationRequestSchema,
  InvitationSendEmailRequestSchema,
  InvitationStageSchema,
  InvitationStageRequestSchema,
  MutualTLSStageSchema,
  MutualTLSStageRequestSchema,
  NetworkBindingEnumSchema,
  NotConfiguredActionEnumSchema,
  PaginatedAccountLockdownStageListSchema,
  PaginatedAuthenticatorDuoStageListSchema,
  PaginatedAuthenticatorEmailStageListSchema,
  PaginatedAuthenticatorEndpointGDTCStageListSchema,
  PaginatedAuthenticatorSMSStageListSchema,
  PaginatedAuthenticatorStaticStageListSchema,
  PaginatedAuthenticatorTOTPStageListSchema,
  PaginatedAuthenticatorValidateStageListSchema,
  PaginatedAuthenticatorWebAuthnStageListSchema,
  PaginatedCaptchaStageListSchema,
  PaginatedConsentStageListSchema,
  PaginatedDenyStageListSchema,
  PaginatedDummyStageListSchema,
  PaginatedEmailStageListSchema,
  PaginatedEndpointStageListSchema,
  PaginatedIdentificationStageListSchema,
  PaginatedInvitationListSchema,
  PaginatedInvitationStageListSchema,
  PaginatedMutualTLSStageListSchema,
  PaginatedPasswordStageListSchema,
  PaginatedPromptListSchema,
  PaginatedPromptStageListSchema,
  PaginatedRedirectStageListSchema,
  PaginatedSourceStageListSchema,
  PaginatedStageListSchema,
  PaginatedUserDeleteStageListSchema,
  PaginatedUserLoginStageListSchema,
  PaginatedUserLogoutStageListSchema,
  PaginatedUserWriteStageListSchema,
  PaginatedWebAuthnDeviceTypeListSchema,
  PaginationSchema,
  PartialUserSchema,
  PasswordStageSchema,
  PasswordStageRequestSchema,
  PatchedAccountLockdownStageRequestSchema,
  PatchedAuthenticatorDuoStageRequestSchema,
  PatchedAuthenticatorEmailStageRequestSchema,
  PatchedAuthenticatorEndpointGDTCStageRequestSchema,
  PatchedAuthenticatorSMSStageRequestSchema,
  PatchedAuthenticatorStaticStageRequestSchema,
  PatchedAuthenticatorTOTPStageRequestSchema,
  PatchedAuthenticatorValidateStageRequestSchema,
  PatchedAuthenticatorWebAuthnStageRequestSchema,
  PatchedCaptchaStageRequestSchema,
  PatchedConsentStageRequestSchema,
  PatchedDenyStageRequestSchema,
  PatchedDummyStageRequestSchema,
  PatchedEmailStageRequestSchema,
  PatchedEndpointStageRequestSchema,
  PatchedIdentificationStageRequestSchema,
  PatchedInvitationRequestSchema,
  PatchedInvitationStageRequestSchema,
  PatchedMutualTLSStageRequestSchema,
  PatchedPasswordStageRequestSchema,
  PatchedPromptRequestSchema,
  PatchedPromptStageRequestSchema,
  PatchedRedirectStageRequestSchema,
  PatchedSourceStageRequestSchema,
  PatchedUserDeleteStageRequestSchema,
  PatchedUserLoginStageRequestSchema,
  PatchedUserLogoutStageRequestSchema,
  PatchedUserWriteStageRequestSchema,
  PolicyEngineModeSchema,
  PromptSchema,
  PromptChallengeSchema,
  PromptChoiceSchema,
  PromptRequestSchema,
  PromptStageSchema,
  PromptStageRequestSchema,
  PromptTypeEnumSchema,
  ProviderEnumSchema,
  RedirectStageSchema,
  RedirectStageModeEnumSchema,
  RedirectStageRequestSchema,
  RequestContentTypeEnumSchema,
  ResumeOnMatchFailuresEnumSchema,
  SourceStageSchema,
  SourceStageRequestSchema,
  StageSchema,
  StageModeEnumSchema,
  StagePromptSchema,
  ThemedUrlsSchema,
  TypeCreateSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  UserAttributeEnumSchema,
  UserCreationModeEnumSchema,
  UserDeleteStageSchema,
  UserDeleteStageRequestSchema,
  UserFieldsEnumSchema,
  UserLoginStageSchema,
  UserLoginStageRequestSchema,
  UserLogoutStageSchema,
  UserLogoutStageRequestSchema,
  UserSettingSchema,
  UserTypeEnumSchema,
  UserVerificationEnumSchema,
  UserWriteStageSchema,
  UserWriteStageRequestSchema,
  ValidationErrorSchema,
  WebAuthnDeviceTypeSchema,
  WebAuthnHintEnumSchema,
} from '../../components/schemas'
import { StagesModel } from './model'

export const stages = new Elysia()
  .model({
    AccountLockdownStage: AccountLockdownStageSchema,
    AccountLockdownStageRequest: AccountLockdownStageRequestSchema,
    AuthTypeEnum: AuthTypeEnumSchema,
    AuthenticationEnum: AuthenticationEnumSchema,
    AuthenticatorAttachmentEnum: AuthenticatorAttachmentEnumSchema,
    AuthenticatorDuoStage: AuthenticatorDuoStageSchema,
    AuthenticatorDuoStageDeviceImportResponse: AuthenticatorDuoStageDeviceImportResponseSchema,
    AuthenticatorDuoStageManualDeviceImportRequest:
      AuthenticatorDuoStageManualDeviceImportRequestSchema,
    AuthenticatorDuoStageRequest: AuthenticatorDuoStageRequestSchema,
    AuthenticatorEmailStage: AuthenticatorEmailStageSchema,
    AuthenticatorEmailStageRequest: AuthenticatorEmailStageRequestSchema,
    AuthenticatorEndpointGDTCStage: AuthenticatorEndpointGDTCStageSchema,
    AuthenticatorEndpointGDTCStageRequest: AuthenticatorEndpointGDTCStageRequestSchema,
    AuthenticatorSMSStage: AuthenticatorSMSStageSchema,
    AuthenticatorSMSStageRequest: AuthenticatorSMSStageRequestSchema,
    AuthenticatorStaticStage: AuthenticatorStaticStageSchema,
    AuthenticatorStaticStageRequest: AuthenticatorStaticStageRequestSchema,
    AuthenticatorTOTPStage: AuthenticatorTOTPStageSchema,
    AuthenticatorTOTPStageRequest: AuthenticatorTOTPStageRequestSchema,
    AuthenticatorValidateStage: AuthenticatorValidateStageSchema,
    AuthenticatorValidateStageRequest: AuthenticatorValidateStageRequestSchema,
    AuthenticatorWebAuthnStage: AuthenticatorWebAuthnStageSchema,
    AuthenticatorWebAuthnStageRequest: AuthenticatorWebAuthnStageRequestSchema,
    Autocomplete: AutocompleteSchema,
    BackendsEnum: BackendsEnumSchema,
    CaptchaStage: CaptchaStageSchema,
    CaptchaStageRequest: CaptchaStageRequestSchema,
    CertAttributeEnum: CertAttributeEnumSchema,
    Connector: ConnectorSchema,
    ConsentModeEnum: ConsentModeEnumSchema,
    ConsentStage: ConsentStageSchema,
    ConsentStageRequest: ConsentStageRequestSchema,
    ContextualFlowInfo: ContextualFlowInfoSchema,
    ContextualFlowInfoLayoutEnum: ContextualFlowInfoLayoutEnumSchema,
    DeniedActionEnum: DeniedActionEnumSchema,
    DenyStage: DenyStageSchema,
    DenyStageRequest: DenyStageRequestSchema,
    DeviceClassesEnum: DeviceClassesEnumSchema,
    DigitsEnum: DigitsEnumSchema,
    DummyStage: DummyStageSchema,
    DummyStageRequest: DummyStageRequestSchema,
    DuoDeviceEnrollmentStatus: DuoDeviceEnrollmentStatusSchema,
    DuoResponseEnum: DuoResponseEnumSchema,
    EmailStage: EmailStageSchema,
    EmailStageRequest: EmailStageRequestSchema,
    EndpointStage: EndpointStageSchema,
    EndpointStageRequest: EndpointStageRequestSchema,
    ErrorDetail: ErrorDetailSchema,
    Flow: FlowSchema,
    FlowDesignationEnum: FlowDesignationEnumSchema,
    FlowLayoutEnum: FlowLayoutEnumSchema,
    FlowMessage: FlowMessageSchema,
    FlowMessageLevelEnum: FlowMessageLevelEnumSchema,
    FlowSet: FlowSetSchema,
    GenericError: GenericErrorSchema,
    GeoipBindingEnum: GeoipBindingEnumSchema,
    IdentificationStage: IdentificationStageSchema,
    IdentificationStageRequest: IdentificationStageRequestSchema,
    Invitation: InvitationSchema,
    InvitationRequest: InvitationRequestSchema,
    InvitationSendEmailRequest: InvitationSendEmailRequestSchema,
    InvitationStage: InvitationStageSchema,
    InvitationStageRequest: InvitationStageRequestSchema,
    MutualTLSStage: MutualTLSStageSchema,
    MutualTLSStageRequest: MutualTLSStageRequestSchema,
    NetworkBindingEnum: NetworkBindingEnumSchema,
    NotConfiguredActionEnum: NotConfiguredActionEnumSchema,
    PaginatedAccountLockdownStageList: PaginatedAccountLockdownStageListSchema,
    PaginatedAuthenticatorDuoStageList: PaginatedAuthenticatorDuoStageListSchema,
    PaginatedAuthenticatorEmailStageList: PaginatedAuthenticatorEmailStageListSchema,
    PaginatedAuthenticatorEndpointGDTCStageList: PaginatedAuthenticatorEndpointGDTCStageListSchema,
    PaginatedAuthenticatorSMSStageList: PaginatedAuthenticatorSMSStageListSchema,
    PaginatedAuthenticatorStaticStageList: PaginatedAuthenticatorStaticStageListSchema,
    PaginatedAuthenticatorTOTPStageList: PaginatedAuthenticatorTOTPStageListSchema,
    PaginatedAuthenticatorValidateStageList: PaginatedAuthenticatorValidateStageListSchema,
    PaginatedAuthenticatorWebAuthnStageList: PaginatedAuthenticatorWebAuthnStageListSchema,
    PaginatedCaptchaStageList: PaginatedCaptchaStageListSchema,
    PaginatedConsentStageList: PaginatedConsentStageListSchema,
    PaginatedDenyStageList: PaginatedDenyStageListSchema,
    PaginatedDummyStageList: PaginatedDummyStageListSchema,
    PaginatedEmailStageList: PaginatedEmailStageListSchema,
    PaginatedEndpointStageList: PaginatedEndpointStageListSchema,
    PaginatedIdentificationStageList: PaginatedIdentificationStageListSchema,
    PaginatedInvitationList: PaginatedInvitationListSchema,
    PaginatedInvitationStageList: PaginatedInvitationStageListSchema,
    PaginatedMutualTLSStageList: PaginatedMutualTLSStageListSchema,
    PaginatedPasswordStageList: PaginatedPasswordStageListSchema,
    PaginatedPromptList: PaginatedPromptListSchema,
    PaginatedPromptStageList: PaginatedPromptStageListSchema,
    PaginatedRedirectStageList: PaginatedRedirectStageListSchema,
    PaginatedSourceStageList: PaginatedSourceStageListSchema,
    PaginatedStageList: PaginatedStageListSchema,
    PaginatedUserDeleteStageList: PaginatedUserDeleteStageListSchema,
    PaginatedUserLoginStageList: PaginatedUserLoginStageListSchema,
    PaginatedUserLogoutStageList: PaginatedUserLogoutStageListSchema,
    PaginatedUserWriteStageList: PaginatedUserWriteStageListSchema,
    PaginatedWebAuthnDeviceTypeList: PaginatedWebAuthnDeviceTypeListSchema,
    Pagination: PaginationSchema,
    PartialUser: PartialUserSchema,
    PasswordStage: PasswordStageSchema,
    PasswordStageRequest: PasswordStageRequestSchema,
    PatchedAccountLockdownStageRequest: PatchedAccountLockdownStageRequestSchema,
    PatchedAuthenticatorDuoStageRequest: PatchedAuthenticatorDuoStageRequestSchema,
    PatchedAuthenticatorEmailStageRequest: PatchedAuthenticatorEmailStageRequestSchema,
    PatchedAuthenticatorEndpointGDTCStageRequest:
      PatchedAuthenticatorEndpointGDTCStageRequestSchema,
    PatchedAuthenticatorSMSStageRequest: PatchedAuthenticatorSMSStageRequestSchema,
    PatchedAuthenticatorStaticStageRequest: PatchedAuthenticatorStaticStageRequestSchema,
    PatchedAuthenticatorTOTPStageRequest: PatchedAuthenticatorTOTPStageRequestSchema,
    PatchedAuthenticatorValidateStageRequest: PatchedAuthenticatorValidateStageRequestSchema,
    PatchedAuthenticatorWebAuthnStageRequest: PatchedAuthenticatorWebAuthnStageRequestSchema,
    PatchedCaptchaStageRequest: PatchedCaptchaStageRequestSchema,
    PatchedConsentStageRequest: PatchedConsentStageRequestSchema,
    PatchedDenyStageRequest: PatchedDenyStageRequestSchema,
    PatchedDummyStageRequest: PatchedDummyStageRequestSchema,
    PatchedEmailStageRequest: PatchedEmailStageRequestSchema,
    PatchedEndpointStageRequest: PatchedEndpointStageRequestSchema,
    PatchedIdentificationStageRequest: PatchedIdentificationStageRequestSchema,
    PatchedInvitationRequest: PatchedInvitationRequestSchema,
    PatchedInvitationStageRequest: PatchedInvitationStageRequestSchema,
    PatchedMutualTLSStageRequest: PatchedMutualTLSStageRequestSchema,
    PatchedPasswordStageRequest: PatchedPasswordStageRequestSchema,
    PatchedPromptRequest: PatchedPromptRequestSchema,
    PatchedPromptStageRequest: PatchedPromptStageRequestSchema,
    PatchedRedirectStageRequest: PatchedRedirectStageRequestSchema,
    PatchedSourceStageRequest: PatchedSourceStageRequestSchema,
    PatchedUserDeleteStageRequest: PatchedUserDeleteStageRequestSchema,
    PatchedUserLoginStageRequest: PatchedUserLoginStageRequestSchema,
    PatchedUserLogoutStageRequest: PatchedUserLogoutStageRequestSchema,
    PatchedUserWriteStageRequest: PatchedUserWriteStageRequestSchema,
    PolicyEngineMode: PolicyEngineModeSchema,
    Prompt: PromptSchema,
    PromptChallenge: PromptChallengeSchema,
    PromptChoice: PromptChoiceSchema,
    PromptRequest: PromptRequestSchema,
    PromptStage: PromptStageSchema,
    PromptStageRequest: PromptStageRequestSchema,
    PromptTypeEnum: PromptTypeEnumSchema,
    ProviderEnum: ProviderEnumSchema,
    RedirectStage: RedirectStageSchema,
    RedirectStageModeEnum: RedirectStageModeEnumSchema,
    RedirectStageRequest: RedirectStageRequestSchema,
    RequestContentTypeEnum: RequestContentTypeEnumSchema,
    ResumeOnMatchFailuresEnum: ResumeOnMatchFailuresEnumSchema,
    SourceStage: SourceStageSchema,
    SourceStageRequest: SourceStageRequestSchema,
    Stage: StageSchema,
    StageModeEnum: StageModeEnumSchema,
    StagePrompt: StagePromptSchema,
    ThemedUrls: ThemedUrlsSchema,
    TypeCreate: TypeCreateSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    UserAttributeEnum: UserAttributeEnumSchema,
    UserCreationModeEnum: UserCreationModeEnumSchema,
    UserDeleteStage: UserDeleteStageSchema,
    UserDeleteStageRequest: UserDeleteStageRequestSchema,
    UserFieldsEnum: UserFieldsEnumSchema,
    UserLoginStage: UserLoginStageSchema,
    UserLoginStageRequest: UserLoginStageRequestSchema,
    UserLogoutStage: UserLogoutStageSchema,
    UserLogoutStageRequest: UserLogoutStageRequestSchema,
    UserSetting: UserSettingSchema,
    UserTypeEnum: UserTypeEnumSchema,
    UserVerificationEnum: UserVerificationEnumSchema,
    UserWriteStage: UserWriteStageSchema,
    UserWriteStageRequest: UserWriteStageRequestSchema,
    ValidationError: ValidationErrorSchema,
    WebAuthnDeviceType: WebAuthnDeviceTypeSchema,
    WebAuthnHintEnum: WebAuthnHintEnumSchema,
  })
  .get('/stages/account_lockdown', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_account_lockdown_listQuery,
    response: {
      200: 'PaginatedAccountLockdownStageList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
      operationId: 'stages_account_lockdown_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/account_lockdown', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountLockdownStageRequest',
    response: { 201: 'AccountLockdownStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
      operationId: 'stages_account_lockdown_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/account_lockdown/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_account_lockdown_retrieveParams,
    response: { 200: 'AccountLockdownStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
      operationId: 'stages_account_lockdown_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/account_lockdown/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_account_lockdown_updateParams,
    body: 'AccountLockdownStageRequest',
    response: { 200: 'AccountLockdownStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
      operationId: 'stages_account_lockdown_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/account_lockdown/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_account_lockdown_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
      operationId: 'stages_account_lockdown_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/account_lockdown/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_account_lockdown_partial_updateParams,
    body: 'PatchedAccountLockdownStageRequest',
    response: { 200: 'AccountLockdownStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
      operationId: 'stages_account_lockdown_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/account_lockdown/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_account_lockdown_used_by_listParams,
    response: {
      200: StagesModel.stages_account_lockdown_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_account_lockdown_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_all_listQuery,
    response: { 200: 'PaginatedStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Stage Viewset',
      operationId: 'stages_all_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/all/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_all_retrieveParams,
    response: { 200: 'Stage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Stage Viewset',
      operationId: 'stages_all_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/all/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_all_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Stage Viewset',
      operationId: 'stages_all_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/all/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_all_used_by_listParams,
    response: {
      200: StagesModel.stages_all_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_all_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/all/types', () => { throw new Error('Not implemented') }, {
    response: {
      200: StagesModel.stages_all_types_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get all creatable types',
      operationId: 'stages_all_types_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/all/user_settings', () => { throw new Error('Not implemented') }, {
    response: {
      200: StagesModel.stages_all_user_settings_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get all stages the user can configure',
      operationId: 'stages_all_user_settings_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/duo', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_authenticator_duo_listQuery,
    response: {
      200: 'PaginatedAuthenticatorDuoStageList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
      operationId: 'stages_authenticator_duo_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/authenticator/duo', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticatorDuoStageRequest',
    response: { 201: 'AuthenticatorDuoStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
      operationId: 'stages_authenticator_duo_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/duo/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_duo_retrieveParams,
    response: { 200: 'AuthenticatorDuoStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
      operationId: 'stages_authenticator_duo_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/authenticator/duo/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_duo_updateParams,
    body: 'AuthenticatorDuoStageRequest',
    response: { 200: 'AuthenticatorDuoStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
      operationId: 'stages_authenticator_duo_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/authenticator/duo/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_duo_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
      operationId: 'stages_authenticator_duo_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/authenticator/duo/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_duo_partial_updateParams,
    body: 'PatchedAuthenticatorDuoStageRequest',
    response: { 200: 'AuthenticatorDuoStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
      operationId: 'stages_authenticator_duo_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/authenticator/duo/:stage_uuid/enrollment_status', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_duo_enrollment_status_createParams,
    response: { 200: 'DuoDeviceEnrollmentStatus', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Check enrollment status of user details in current session',
      operationId: 'stages_authenticator_duo_enrollment_status_create',
      security: [{}],
    },
  })
  .post('/stages/authenticator/duo/:stage_uuid/import_device_manual', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_duo_import_device_manual_createParams,
    body: 'AuthenticatorDuoStageManualDeviceImportRequest',
    response: { 204: t.Void(), 400: t.Void(), 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Import duo devices into authentik',
      operationId: 'stages_authenticator_duo_import_device_manual_create',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/authenticator/duo/:stage_uuid/import_devices_automatic', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_duo_import_devices_automatic_createParams,
    response: {
      200: 'AuthenticatorDuoStageDeviceImportResponse',
      400: t.Void(),
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Import duo devices into authentik',
      operationId: 'stages_authenticator_duo_import_devices_automatic_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/duo/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_duo_used_by_listParams,
    response: {
      200: StagesModel.stages_authenticator_duo_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_authenticator_duo_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/email', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_authenticator_email_listQuery,
    response: {
      200: 'PaginatedAuthenticatorEmailStageList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
      operationId: 'stages_authenticator_email_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/authenticator/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticatorEmailStageRequest',
    response: { 201: 'AuthenticatorEmailStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
      operationId: 'stages_authenticator_email_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/email/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_email_retrieveParams,
    response: { 200: 'AuthenticatorEmailStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
      operationId: 'stages_authenticator_email_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/authenticator/email/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_email_updateParams,
    body: 'AuthenticatorEmailStageRequest',
    response: { 200: 'AuthenticatorEmailStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
      operationId: 'stages_authenticator_email_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/authenticator/email/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_email_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
      operationId: 'stages_authenticator_email_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/authenticator/email/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_email_partial_updateParams,
    body: 'PatchedAuthenticatorEmailStageRequest',
    response: { 200: 'AuthenticatorEmailStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
      operationId: 'stages_authenticator_email_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/email/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_email_used_by_listParams,
    response: {
      200: StagesModel.stages_authenticator_email_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_authenticator_email_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/endpoint_gdtc', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_authenticator_endpoint_gdtc_listQuery,
    response: {
      200: 'PaginatedAuthenticatorEndpointGDTCStageList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      operationId: 'stages_authenticator_endpoint_gdtc_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/authenticator/endpoint_gdtc', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticatorEndpointGDTCStageRequest',
    response: {
      201: 'AuthenticatorEndpointGDTCStage',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      operationId: 'stages_authenticator_endpoint_gdtc_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/endpoint_gdtc/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_endpoint_gdtc_retrieveParams,
    response: {
      200: 'AuthenticatorEndpointGDTCStage',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      operationId: 'stages_authenticator_endpoint_gdtc_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/authenticator/endpoint_gdtc/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_endpoint_gdtc_updateParams,
    body: 'AuthenticatorEndpointGDTCStageRequest',
    response: {
      200: 'AuthenticatorEndpointGDTCStage',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      operationId: 'stages_authenticator_endpoint_gdtc_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/authenticator/endpoint_gdtc/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_endpoint_gdtc_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      operationId: 'stages_authenticator_endpoint_gdtc_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/authenticator/endpoint_gdtc/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_endpoint_gdtc_partial_updateParams,
    body: 'PatchedAuthenticatorEndpointGDTCStageRequest',
    response: {
      200: 'AuthenticatorEndpointGDTCStage',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      operationId: 'stages_authenticator_endpoint_gdtc_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/endpoint_gdtc/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_endpoint_gdtc_used_by_listParams,
    response: {
      200: StagesModel.stages_authenticator_endpoint_gdtc_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_authenticator_endpoint_gdtc_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/sms', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_authenticator_sms_listQuery,
    response: {
      200: 'PaginatedAuthenticatorSMSStageList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
      operationId: 'stages_authenticator_sms_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/authenticator/sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticatorSMSStageRequest',
    response: { 201: 'AuthenticatorSMSStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
      operationId: 'stages_authenticator_sms_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/sms/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_sms_retrieveParams,
    response: { 200: 'AuthenticatorSMSStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
      operationId: 'stages_authenticator_sms_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/authenticator/sms/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_sms_updateParams,
    body: 'AuthenticatorSMSStageRequest',
    response: { 200: 'AuthenticatorSMSStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
      operationId: 'stages_authenticator_sms_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/authenticator/sms/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_sms_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
      operationId: 'stages_authenticator_sms_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/authenticator/sms/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_sms_partial_updateParams,
    body: 'PatchedAuthenticatorSMSStageRequest',
    response: { 200: 'AuthenticatorSMSStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
      operationId: 'stages_authenticator_sms_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/sms/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_sms_used_by_listParams,
    response: {
      200: StagesModel.stages_authenticator_sms_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_authenticator_sms_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/static', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_authenticator_static_listQuery,
    response: {
      200: 'PaginatedAuthenticatorStaticStageList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
      operationId: 'stages_authenticator_static_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/authenticator/static', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticatorStaticStageRequest',
    response: { 201: 'AuthenticatorStaticStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
      operationId: 'stages_authenticator_static_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/static/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_static_retrieveParams,
    response: { 200: 'AuthenticatorStaticStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
      operationId: 'stages_authenticator_static_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/authenticator/static/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_static_updateParams,
    body: 'AuthenticatorStaticStageRequest',
    response: { 200: 'AuthenticatorStaticStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
      operationId: 'stages_authenticator_static_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/authenticator/static/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_static_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
      operationId: 'stages_authenticator_static_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/authenticator/static/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_static_partial_updateParams,
    body: 'PatchedAuthenticatorStaticStageRequest',
    response: { 200: 'AuthenticatorStaticStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
      operationId: 'stages_authenticator_static_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/static/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_static_used_by_listParams,
    response: {
      200: StagesModel.stages_authenticator_static_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_authenticator_static_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/totp', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_authenticator_totp_listQuery,
    response: {
      200: 'PaginatedAuthenticatorTOTPStageList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
      operationId: 'stages_authenticator_totp_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/authenticator/totp', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticatorTOTPStageRequest',
    response: { 201: 'AuthenticatorTOTPStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
      operationId: 'stages_authenticator_totp_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/totp/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_totp_retrieveParams,
    response: { 200: 'AuthenticatorTOTPStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
      operationId: 'stages_authenticator_totp_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/authenticator/totp/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_totp_updateParams,
    body: 'AuthenticatorTOTPStageRequest',
    response: { 200: 'AuthenticatorTOTPStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
      operationId: 'stages_authenticator_totp_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/authenticator/totp/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_totp_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
      operationId: 'stages_authenticator_totp_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/authenticator/totp/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_totp_partial_updateParams,
    body: 'PatchedAuthenticatorTOTPStageRequest',
    response: { 200: 'AuthenticatorTOTPStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
      operationId: 'stages_authenticator_totp_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/totp/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_totp_used_by_listParams,
    response: {
      200: StagesModel.stages_authenticator_totp_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_authenticator_totp_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/validate', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_authenticator_validate_listQuery,
    response: {
      200: 'PaginatedAuthenticatorValidateStageList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
      operationId: 'stages_authenticator_validate_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/authenticator/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticatorValidateStageRequest',
    response: { 201: 'AuthenticatorValidateStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
      operationId: 'stages_authenticator_validate_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/validate/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_validate_retrieveParams,
    response: { 200: 'AuthenticatorValidateStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
      operationId: 'stages_authenticator_validate_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/authenticator/validate/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_validate_updateParams,
    body: 'AuthenticatorValidateStageRequest',
    response: { 200: 'AuthenticatorValidateStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
      operationId: 'stages_authenticator_validate_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/authenticator/validate/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_validate_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
      operationId: 'stages_authenticator_validate_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/authenticator/validate/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_validate_partial_updateParams,
    body: 'PatchedAuthenticatorValidateStageRequest',
    response: { 200: 'AuthenticatorValidateStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
      operationId: 'stages_authenticator_validate_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/validate/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_validate_used_by_listParams,
    response: {
      200: StagesModel.stages_authenticator_validate_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_authenticator_validate_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/webauthn', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_authenticator_webauthn_listQuery,
    response: {
      200: 'PaginatedAuthenticatorWebAuthnStageList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
      operationId: 'stages_authenticator_webauthn_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/authenticator/webauthn', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticatorWebAuthnStageRequest',
    response: { 201: 'AuthenticatorWebAuthnStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
      operationId: 'stages_authenticator_webauthn_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/webauthn/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_webauthn_retrieveParams,
    response: { 200: 'AuthenticatorWebAuthnStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
      operationId: 'stages_authenticator_webauthn_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/authenticator/webauthn/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_webauthn_updateParams,
    body: 'AuthenticatorWebAuthnStageRequest',
    response: { 200: 'AuthenticatorWebAuthnStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
      operationId: 'stages_authenticator_webauthn_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/authenticator/webauthn/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_webauthn_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
      operationId: 'stages_authenticator_webauthn_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/authenticator/webauthn/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_webauthn_partial_updateParams,
    body: 'PatchedAuthenticatorWebAuthnStageRequest',
    response: { 200: 'AuthenticatorWebAuthnStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
      operationId: 'stages_authenticator_webauthn_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/webauthn/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_webauthn_used_by_listParams,
    response: {
      200: StagesModel.stages_authenticator_webauthn_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_authenticator_webauthn_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/webauthn_device_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_authenticator_webauthn_device_types_listQuery,
    response: {
      200: 'PaginatedWebAuthnDeviceTypeList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'WebAuthnDeviceType Viewset',
      operationId: 'stages_authenticator_webauthn_device_types_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/authenticator/webauthn_device_types/:aaguid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_authenticator_webauthn_device_types_retrieveParams,
    response: { 200: 'WebAuthnDeviceType', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'WebAuthnDeviceType Viewset',
      operationId: 'stages_authenticator_webauthn_device_types_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/captcha', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_captcha_listQuery,
    response: { 200: 'PaginatedCaptchaStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
      operationId: 'stages_captcha_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/captcha', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CaptchaStageRequest',
    response: { 201: 'CaptchaStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
      operationId: 'stages_captcha_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/captcha/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_captcha_retrieveParams,
    response: { 200: 'CaptchaStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
      operationId: 'stages_captcha_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/captcha/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_captcha_updateParams,
    body: 'CaptchaStageRequest',
    response: { 200: 'CaptchaStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
      operationId: 'stages_captcha_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/captcha/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_captcha_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
      operationId: 'stages_captcha_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/captcha/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_captcha_partial_updateParams,
    body: 'PatchedCaptchaStageRequest',
    response: { 200: 'CaptchaStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
      operationId: 'stages_captcha_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/captcha/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_captcha_used_by_listParams,
    response: {
      200: StagesModel.stages_captcha_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_captcha_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/consent', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_consent_listQuery,
    response: { 200: 'PaginatedConsentStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'ConsentStage Viewset',
      operationId: 'stages_consent_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/consent', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConsentStageRequest',
    response: { 201: 'ConsentStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'ConsentStage Viewset',
      operationId: 'stages_consent_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/consent/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_consent_retrieveParams,
    response: { 200: 'ConsentStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'ConsentStage Viewset',
      operationId: 'stages_consent_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/consent/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_consent_updateParams,
    body: 'ConsentStageRequest',
    response: { 200: 'ConsentStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'ConsentStage Viewset',
      operationId: 'stages_consent_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/consent/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_consent_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'ConsentStage Viewset',
      operationId: 'stages_consent_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/consent/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_consent_partial_updateParams,
    body: 'PatchedConsentStageRequest',
    response: { 200: 'ConsentStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'ConsentStage Viewset',
      operationId: 'stages_consent_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/consent/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_consent_used_by_listParams,
    response: {
      200: StagesModel.stages_consent_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_consent_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/deny', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_deny_listQuery,
    response: { 200: 'PaginatedDenyStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'DenyStage Viewset',
      operationId: 'stages_deny_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/deny', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DenyStageRequest',
    response: { 201: 'DenyStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'DenyStage Viewset',
      operationId: 'stages_deny_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/deny/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_deny_retrieveParams,
    response: { 200: 'DenyStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'DenyStage Viewset',
      operationId: 'stages_deny_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/deny/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_deny_updateParams,
    body: 'DenyStageRequest',
    response: { 200: 'DenyStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'DenyStage Viewset',
      operationId: 'stages_deny_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/deny/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_deny_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'DenyStage Viewset',
      operationId: 'stages_deny_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/deny/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_deny_partial_updateParams,
    body: 'PatchedDenyStageRequest',
    response: { 200: 'DenyStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'DenyStage Viewset',
      operationId: 'stages_deny_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/deny/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_deny_used_by_listParams,
    response: {
      200: StagesModel.stages_deny_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_deny_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/dummy', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_dummy_listQuery,
    response: { 200: 'PaginatedDummyStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'DummyStage Viewset',
      operationId: 'stages_dummy_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/dummy', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DummyStageRequest',
    response: { 201: 'DummyStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'DummyStage Viewset',
      operationId: 'stages_dummy_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/dummy/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_dummy_retrieveParams,
    response: { 200: 'DummyStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'DummyStage Viewset',
      operationId: 'stages_dummy_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/dummy/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_dummy_updateParams,
    body: 'DummyStageRequest',
    response: { 200: 'DummyStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'DummyStage Viewset',
      operationId: 'stages_dummy_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/dummy/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_dummy_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'DummyStage Viewset',
      operationId: 'stages_dummy_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/dummy/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_dummy_partial_updateParams,
    body: 'PatchedDummyStageRequest',
    response: { 200: 'DummyStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'DummyStage Viewset',
      operationId: 'stages_dummy_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/dummy/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_dummy_used_by_listParams,
    response: {
      200: StagesModel.stages_dummy_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_dummy_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/email', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_email_listQuery,
    response: { 200: 'PaginatedEmailStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'EmailStage Viewset',
      operationId: 'stages_email_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailStageRequest',
    response: { 201: 'EmailStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'EmailStage Viewset',
      operationId: 'stages_email_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/email/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_email_retrieveParams,
    response: { 200: 'EmailStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'EmailStage Viewset',
      operationId: 'stages_email_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/email/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_email_updateParams,
    body: 'EmailStageRequest',
    response: { 200: 'EmailStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'EmailStage Viewset',
      operationId: 'stages_email_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/email/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_email_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'EmailStage Viewset',
      operationId: 'stages_email_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/email/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_email_partial_updateParams,
    body: 'PatchedEmailStageRequest',
    response: { 200: 'EmailStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'EmailStage Viewset',
      operationId: 'stages_email_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/email/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_email_used_by_listParams,
    response: {
      200: StagesModel.stages_email_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_email_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/email/templates', () => { throw new Error('Not implemented') }, {
    response: {
      200: StagesModel.stages_email_templates_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get all available templates, including custom templates',
      operationId: 'stages_email_templates_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/endpoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_endpoints_listQuery,
    response: { 200: 'PaginatedEndpointStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'EndpointStage Viewset',
      operationId: 'stages_endpoints_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/endpoints', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EndpointStageRequest',
    response: { 201: 'EndpointStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'EndpointStage Viewset',
      operationId: 'stages_endpoints_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/endpoints/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_endpoints_retrieveParams,
    response: { 200: 'EndpointStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'EndpointStage Viewset',
      operationId: 'stages_endpoints_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/endpoints/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_endpoints_updateParams,
    body: 'EndpointStageRequest',
    response: { 200: 'EndpointStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'EndpointStage Viewset',
      operationId: 'stages_endpoints_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/endpoints/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_endpoints_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'EndpointStage Viewset',
      operationId: 'stages_endpoints_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/endpoints/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_endpoints_partial_updateParams,
    body: 'PatchedEndpointStageRequest',
    response: { 200: 'EndpointStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'EndpointStage Viewset',
      operationId: 'stages_endpoints_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/endpoints/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_endpoints_used_by_listParams,
    response: {
      200: StagesModel.stages_endpoints_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_endpoints_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/identification', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_identification_listQuery,
    response: {
      200: 'PaginatedIdentificationStageList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
      operationId: 'stages_identification_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/identification', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdentificationStageRequest',
    response: { 201: 'IdentificationStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
      operationId: 'stages_identification_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/identification/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_identification_retrieveParams,
    response: { 200: 'IdentificationStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
      operationId: 'stages_identification_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/identification/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_identification_updateParams,
    body: 'IdentificationStageRequest',
    response: { 200: 'IdentificationStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
      operationId: 'stages_identification_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/identification/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_identification_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
      operationId: 'stages_identification_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/identification/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_identification_partial_updateParams,
    body: 'PatchedIdentificationStageRequest',
    response: { 200: 'IdentificationStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
      operationId: 'stages_identification_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/identification/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_identification_used_by_listParams,
    response: {
      200: StagesModel.stages_identification_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_identification_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/invitation/invitations', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_invitation_invitations_listQuery,
    response: { 200: 'PaginatedInvitationList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Invitation Viewset',
      operationId: 'stages_invitation_invitations_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/invitation/invitations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InvitationRequest',
    response: { 201: 'Invitation', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Invitation Viewset',
      operationId: 'stages_invitation_invitations_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/invitation/invitations/:invite_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_invitation_invitations_retrieveParams,
    response: { 200: 'Invitation', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Invitation Viewset',
      operationId: 'stages_invitation_invitations_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/invitation/invitations/:invite_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_invitation_invitations_updateParams,
    body: 'InvitationRequest',
    response: { 200: 'Invitation', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Invitation Viewset',
      operationId: 'stages_invitation_invitations_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/invitation/invitations/:invite_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_invitation_invitations_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Invitation Viewset',
      operationId: 'stages_invitation_invitations_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/invitation/invitations/:invite_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_invitation_invitations_partial_updateParams,
    body: 'PatchedInvitationRequest',
    response: { 200: 'Invitation', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Invitation Viewset',
      operationId: 'stages_invitation_invitations_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/invitation/invitations/:invite_uuid/send_email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_invitation_invitations_send_email_createParams,
    body: 'InvitationSendEmailRequest',
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Send invitation link via email to one or more addresses',
      operationId: 'stages_invitation_invitations_send_email_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/invitation/invitations/:invite_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_invitation_invitations_used_by_listParams,
    response: {
      200: StagesModel.stages_invitation_invitations_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_invitation_invitations_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/invitation/stages', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_invitation_stages_listQuery,
    response: { 200: 'PaginatedInvitationStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'InvitationStage Viewset',
      operationId: 'stages_invitation_stages_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/invitation/stages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InvitationStageRequest',
    response: { 201: 'InvitationStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'InvitationStage Viewset',
      operationId: 'stages_invitation_stages_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/invitation/stages/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_invitation_stages_retrieveParams,
    response: { 200: 'InvitationStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'InvitationStage Viewset',
      operationId: 'stages_invitation_stages_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/invitation/stages/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_invitation_stages_updateParams,
    body: 'InvitationStageRequest',
    response: { 200: 'InvitationStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'InvitationStage Viewset',
      operationId: 'stages_invitation_stages_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/invitation/stages/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_invitation_stages_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'InvitationStage Viewset',
      operationId: 'stages_invitation_stages_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/invitation/stages/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_invitation_stages_partial_updateParams,
    body: 'PatchedInvitationStageRequest',
    response: { 200: 'InvitationStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'InvitationStage Viewset',
      operationId: 'stages_invitation_stages_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/invitation/stages/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_invitation_stages_used_by_listParams,
    response: {
      200: StagesModel.stages_invitation_stages_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_invitation_stages_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/mtls', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_mtls_listQuery,
    response: { 200: 'PaginatedMutualTLSStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
      operationId: 'stages_mtls_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/mtls', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MutualTLSStageRequest',
    response: { 201: 'MutualTLSStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
      operationId: 'stages_mtls_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/mtls/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_mtls_retrieveParams,
    response: { 200: 'MutualTLSStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
      operationId: 'stages_mtls_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/mtls/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_mtls_updateParams,
    body: 'MutualTLSStageRequest',
    response: { 200: 'MutualTLSStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
      operationId: 'stages_mtls_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/mtls/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_mtls_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
      operationId: 'stages_mtls_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/mtls/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_mtls_partial_updateParams,
    body: 'PatchedMutualTLSStageRequest',
    response: { 200: 'MutualTLSStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
      operationId: 'stages_mtls_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/mtls/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_mtls_used_by_listParams,
    response: {
      200: StagesModel.stages_mtls_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_mtls_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/password', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_password_listQuery,
    response: { 200: 'PaginatedPasswordStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'PasswordStage Viewset',
      operationId: 'stages_password_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordStageRequest',
    response: { 201: 'PasswordStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'PasswordStage Viewset',
      operationId: 'stages_password_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/password/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_password_retrieveParams,
    response: { 200: 'PasswordStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'PasswordStage Viewset',
      operationId: 'stages_password_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/password/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_password_updateParams,
    body: 'PasswordStageRequest',
    response: { 200: 'PasswordStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'PasswordStage Viewset',
      operationId: 'stages_password_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/password/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_password_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'PasswordStage Viewset',
      operationId: 'stages_password_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/password/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_password_partial_updateParams,
    body: 'PatchedPasswordStageRequest',
    response: { 200: 'PasswordStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'PasswordStage Viewset',
      operationId: 'stages_password_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/password/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_password_used_by_listParams,
    response: {
      200: StagesModel.stages_password_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_password_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/prompt/prompts', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_prompt_prompts_listQuery,
    response: { 200: 'PaginatedPromptList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Prompt Viewset',
      operationId: 'stages_prompt_prompts_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/prompt/prompts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PromptRequest',
    response: { 201: 'Prompt', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Prompt Viewset',
      operationId: 'stages_prompt_prompts_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/prompt/prompts/:prompt_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_prompt_prompts_retrieveParams,
    response: { 200: 'Prompt', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Prompt Viewset',
      operationId: 'stages_prompt_prompts_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/prompt/prompts/:prompt_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_prompt_prompts_updateParams,
    body: 'PromptRequest',
    response: { 200: 'Prompt', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Prompt Viewset',
      operationId: 'stages_prompt_prompts_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/prompt/prompts/:prompt_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_prompt_prompts_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Prompt Viewset',
      operationId: 'stages_prompt_prompts_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/prompt/prompts/:prompt_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_prompt_prompts_partial_updateParams,
    body: 'PatchedPromptRequest',
    response: { 200: 'Prompt', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Prompt Viewset',
      operationId: 'stages_prompt_prompts_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/prompt/prompts/:prompt_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_prompt_prompts_used_by_listParams,
    response: {
      200: StagesModel.stages_prompt_prompts_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_prompt_prompts_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/prompt/prompts/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PromptRequest',
    response: { 200: 'PromptChallenge', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'Preview a prompt as a challenge, just like a flow would receive',
      operationId: 'stages_prompt_prompts_preview_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/prompt/stages', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_prompt_stages_listQuery,
    response: { 200: 'PaginatedPromptStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'PromptStage Viewset',
      operationId: 'stages_prompt_stages_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/prompt/stages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PromptStageRequest',
    response: { 201: 'PromptStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'PromptStage Viewset',
      operationId: 'stages_prompt_stages_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/prompt/stages/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_prompt_stages_retrieveParams,
    response: { 200: 'PromptStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'PromptStage Viewset',
      operationId: 'stages_prompt_stages_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/prompt/stages/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_prompt_stages_updateParams,
    body: 'PromptStageRequest',
    response: { 200: 'PromptStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'PromptStage Viewset',
      operationId: 'stages_prompt_stages_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/prompt/stages/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_prompt_stages_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'PromptStage Viewset',
      operationId: 'stages_prompt_stages_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/prompt/stages/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_prompt_stages_partial_updateParams,
    body: 'PatchedPromptStageRequest',
    response: { 200: 'PromptStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'PromptStage Viewset',
      operationId: 'stages_prompt_stages_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/prompt/stages/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_prompt_stages_used_by_listParams,
    response: {
      200: StagesModel.stages_prompt_stages_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_prompt_stages_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/redirect', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_redirect_listQuery,
    response: { 200: 'PaginatedRedirectStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'RedirectStage Viewset',
      operationId: 'stages_redirect_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/redirect', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RedirectStageRequest',
    response: { 201: 'RedirectStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'RedirectStage Viewset',
      operationId: 'stages_redirect_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/redirect/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_redirect_retrieveParams,
    response: { 200: 'RedirectStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'RedirectStage Viewset',
      operationId: 'stages_redirect_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/redirect/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_redirect_updateParams,
    body: 'RedirectStageRequest',
    response: { 200: 'RedirectStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'RedirectStage Viewset',
      operationId: 'stages_redirect_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/redirect/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_redirect_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'RedirectStage Viewset',
      operationId: 'stages_redirect_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/redirect/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_redirect_partial_updateParams,
    body: 'PatchedRedirectStageRequest',
    response: { 200: 'RedirectStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'RedirectStage Viewset',
      operationId: 'stages_redirect_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/redirect/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_redirect_used_by_listParams,
    response: {
      200: StagesModel.stages_redirect_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_redirect_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/source', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_source_listQuery,
    response: { 200: 'PaginatedSourceStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'SourceStage Viewset',
      operationId: 'stages_source_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/source', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceStageRequest',
    response: { 201: 'SourceStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'SourceStage Viewset',
      operationId: 'stages_source_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/source/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_source_retrieveParams,
    response: { 200: 'SourceStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'SourceStage Viewset',
      operationId: 'stages_source_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/source/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_source_updateParams,
    body: 'SourceStageRequest',
    response: { 200: 'SourceStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'SourceStage Viewset',
      operationId: 'stages_source_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/source/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_source_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'SourceStage Viewset',
      operationId: 'stages_source_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/source/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_source_partial_updateParams,
    body: 'PatchedSourceStageRequest',
    response: { 200: 'SourceStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'SourceStage Viewset',
      operationId: 'stages_source_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/source/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_source_used_by_listParams,
    response: {
      200: StagesModel.stages_source_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_source_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/user_delete', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_user_delete_listQuery,
    response: { 200: 'PaginatedUserDeleteStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
      operationId: 'stages_user_delete_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/user_delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserDeleteStageRequest',
    response: { 201: 'UserDeleteStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
      operationId: 'stages_user_delete_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/user_delete/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_delete_retrieveParams,
    response: { 200: 'UserDeleteStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
      operationId: 'stages_user_delete_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/user_delete/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_delete_updateParams,
    body: 'UserDeleteStageRequest',
    response: { 200: 'UserDeleteStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
      operationId: 'stages_user_delete_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/user_delete/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_delete_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
      operationId: 'stages_user_delete_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/user_delete/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_delete_partial_updateParams,
    body: 'PatchedUserDeleteStageRequest',
    response: { 200: 'UserDeleteStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
      operationId: 'stages_user_delete_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/user_delete/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_delete_used_by_listParams,
    response: {
      200: StagesModel.stages_user_delete_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_user_delete_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/user_login', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_user_login_listQuery,
    response: { 200: 'PaginatedUserLoginStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
      operationId: 'stages_user_login_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/user_login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserLoginStageRequest',
    response: { 201: 'UserLoginStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
      operationId: 'stages_user_login_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/user_login/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_login_retrieveParams,
    response: { 200: 'UserLoginStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
      operationId: 'stages_user_login_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/user_login/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_login_updateParams,
    body: 'UserLoginStageRequest',
    response: { 200: 'UserLoginStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
      operationId: 'stages_user_login_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/user_login/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_login_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
      operationId: 'stages_user_login_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/user_login/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_login_partial_updateParams,
    body: 'PatchedUserLoginStageRequest',
    response: { 200: 'UserLoginStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
      operationId: 'stages_user_login_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/user_login/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_login_used_by_listParams,
    response: {
      200: StagesModel.stages_user_login_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_user_login_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/user_logout', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_user_logout_listQuery,
    response: { 200: 'PaginatedUserLogoutStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
      operationId: 'stages_user_logout_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/user_logout', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserLogoutStageRequest',
    response: { 201: 'UserLogoutStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
      operationId: 'stages_user_logout_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/user_logout/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_logout_retrieveParams,
    response: { 200: 'UserLogoutStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
      operationId: 'stages_user_logout_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/user_logout/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_logout_updateParams,
    body: 'UserLogoutStageRequest',
    response: { 200: 'UserLogoutStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
      operationId: 'stages_user_logout_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/user_logout/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_logout_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
      operationId: 'stages_user_logout_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/user_logout/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_logout_partial_updateParams,
    body: 'PatchedUserLogoutStageRequest',
    response: { 200: 'UserLogoutStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
      operationId: 'stages_user_logout_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/user_logout/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_logout_used_by_listParams,
    response: {
      200: StagesModel.stages_user_logout_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_user_logout_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/user_write', ({ query }) => { throw new Error('Not implemented') }, {
    query: StagesModel.stages_user_write_listQuery,
    response: { 200: 'PaginatedUserWriteStageList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
      operationId: 'stages_user_write_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/stages/user_write', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserWriteStageRequest',
    response: { 201: 'UserWriteStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
      operationId: 'stages_user_write_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/user_write/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_write_retrieveParams,
    response: { 200: 'UserWriteStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
      operationId: 'stages_user_write_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/stages/user_write/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_write_updateParams,
    body: 'UserWriteStageRequest',
    response: { 200: 'UserWriteStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
      operationId: 'stages_user_write_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/stages/user_write/:stage_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_write_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
      operationId: 'stages_user_write_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/stages/user_write/:stage_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_write_partial_updateParams,
    body: 'PatchedUserWriteStageRequest',
    response: { 200: 'UserWriteStage', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
      operationId: 'stages_user_write_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/stages/user_write/:stage_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: StagesModel.stages_user_write_used_by_listParams,
    response: {
      200: StagesModel.stages_user_write_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
      operationId: 'stages_user_write_used_by_list',
      security: [{ authentik: [] }],
    },
  })
