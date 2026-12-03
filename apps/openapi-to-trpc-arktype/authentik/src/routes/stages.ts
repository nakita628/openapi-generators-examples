import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountLockdownStageRequestSchema,
  AccountLockdownStageSchema,
  AuthTypeEnumSchema,
  AuthenticatorAttachmentEnumSchema,
  AuthenticatorDuoStageDeviceImportResponseSchema,
  AuthenticatorDuoStageRequestSchema,
  AuthenticatorDuoStageSchema,
  AuthenticatorEmailStageRequestSchema,
  AuthenticatorEmailStageSchema,
  AuthenticatorEndpointGDTCStageRequestSchema,
  AuthenticatorEndpointGDTCStageSchema,
  AuthenticatorSMSStageRequestSchema,
  AuthenticatorSMSStageSchema,
  AuthenticatorStaticStageRequestSchema,
  AuthenticatorStaticStageSchema,
  AuthenticatorTOTPStageRequestSchema,
  AuthenticatorTOTPStageSchema,
  AuthenticatorValidateStageRequestSchema,
  AuthenticatorValidateStageSchema,
  AuthenticatorWebAuthnStageRequestSchema,
  AuthenticatorWebAuthnStageSchema,
  BackendsEnumSchema,
  CaptchaStageRequestSchema,
  CaptchaStageSchema,
  CertAttributeEnumSchema,
  ConsentModeEnumSchema,
  ConsentStageRequestSchema,
  ConsentStageSchema,
  DenyStageRequestSchema,
  DenyStageSchema,
  DeviceClassesEnumSchema,
  DigitsEnumSchema,
  DummyStageRequestSchema,
  DummyStageSchema,
  DuoDeviceEnrollmentStatusSchema,
  EmailStageRequestSchema,
  EmailStageSchema,
  EndpointStageRequestSchema,
  EndpointStageSchema,
  GeoipBindingEnumSchema,
  IdentificationStageRequestSchema,
  IdentificationStageSchema,
  InvitationRequestSchema,
  InvitationSchema,
  InvitationStageRequestSchema,
  InvitationStageSchema,
  MutualTLSStageRequestSchema,
  MutualTLSStageSchema,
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
  PasswordStageRequestSchema,
  PasswordStageSchema,
  PromptChallengeSchema,
  PromptRequestSchema,
  PromptSchema,
  PromptStageRequestSchema,
  PromptStageSchema,
  PromptTypeEnumSchema,
  ProviderEnumSchema,
  RedirectStageModeEnumSchema,
  RedirectStageRequestSchema,
  RedirectStageSchema,
  RequestContentTypeEnumSchema,
  ResumeOnMatchFailuresEnumSchema,
  SourceStageRequestSchema,
  SourceStageSchema,
  StageModeEnumSchema,
  StageSchema,
  TypeCreateSchema,
  UsedBySchema,
  UserAttributeEnumSchema,
  UserCreationModeEnumSchema,
  UserDeleteStageRequestSchema,
  UserDeleteStageSchema,
  UserFieldsEnumSchema,
  UserLoginStageRequestSchema,
  UserLoginStageSchema,
  UserLogoutStageRequestSchema,
  UserLogoutStageSchema,
  UserSettingSchema,
  UserTypeEnumSchema,
  UserVerificationEnumSchema,
  UserWriteStageRequestSchema,
  UserWriteStageSchema,
  WebAuthnDeviceTypeSchema,
  WebAuthnHintEnumSchema,
} from '../components'

const t = initTRPC.create()

export const stagesRouter = t.router({
  getStagesAccountLockdown: t.procedure
    .input(
      type({
        'deactivate_user?': 'boolean',
        'delete_sessions?': 'boolean',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'revoke_tokens?': 'boolean',
        'search?': 'string',
        'self_service_completion_flow?': 'string.uuid',
        'set_unusable_password?': 'boolean',
        'stage_uuid?': 'string.uuid',
      }),
    )
    .output(PaginatedAccountLockdownStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAccountLockdown: t.procedure
    .input(AccountLockdownStageRequestSchema)
    .output(AccountLockdownStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAccountLockdownStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(AccountLockdownStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAccountLockdownStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'deactivate_user?': type('boolean').describe(
          'Deactivate the user account (set is_active to False)',
        ),
        'set_unusable_password?': type('boolean').describe('Set an unusable password for the user'),
        'delete_sessions?': type('boolean').describe('Delete all active sessions for the user'),
        'revoke_tokens?': type('boolean').describe(
          'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
        ),
        'self_service_completion_flow?': type('string.uuid | null').describe(
          "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
        ),
      }),
    )
    .output(AccountLockdownStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAccountLockdownStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAccountLockdownStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'deactivate_user?': type('boolean').describe(
          'Deactivate the user account (set is_active to False)',
        ),
        'set_unusable_password?': type('boolean').describe('Set an unusable password for the user'),
        'delete_sessions?': type('boolean').describe('Delete all active sessions for the user'),
        'revoke_tokens?': type('boolean').describe(
          'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
        ),
        'self_service_completion_flow?': type('string.uuid | null').describe(
          "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
        ),
      }),
    )
    .output(AccountLockdownStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAccountLockdownStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAll: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAllStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(StageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAllStageUuid: t.procedure.input(type({ stage_uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStagesAllStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAllTypes: t.procedure.output(type(TypeCreateSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStagesAllUserSettings: t.procedure.output(type(UserSettingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStagesAuthenticatorDuo: t.procedure
    .input(
      type({
        'api_hostname?': 'string',
        'client_id?': 'string',
        'configure_flow?': 'string.uuid',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedAuthenticatorDuoStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorDuo: t.procedure
    .input(AuthenticatorDuoStageRequestSchema)
    .output(AuthenticatorDuoStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorDuoStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(AuthenticatorDuoStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorDuoStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        client_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        client_secret: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        api_hostname: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'admin_integration_key?': 'string',
        'admin_secret_key?': 'string',
      }),
    )
    .output(AuthenticatorDuoStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorDuoStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorDuoStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        'client_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'api_hostname?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'admin_integration_key?': 'string',
        'admin_secret_key?': 'string',
      }),
    )
    .output(AuthenticatorDuoStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorDuoStageUuidEnrollmentStatus: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(DuoDeviceEnrollmentStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorDuoStageUuidImportDeviceManual: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        duo_user_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        username: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorDuoStageUuidImportDevicesAutomatic: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(AuthenticatorDuoStageDeviceImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorDuoStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEmail: t.procedure
    .input(
      type({
        'configure_flow?': 'string.uuid',
        'friendly_name?': 'string',
        'from_address?': 'string',
        'host?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'password?': 'string',
        'port?': 'number.integer',
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'subject?': 'string',
        'template?': 'string',
        'timeout?': 'number.integer',
        'token_expiry?': 'string',
        'use_global_settings?': 'boolean',
        'use_ssl?': 'boolean',
        'use_tls?': 'boolean',
        'username?': 'string',
      }),
    )
    .output(PaginatedAuthenticatorEmailStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorEmail: t.procedure
    .input(AuthenticatorEmailStageRequestSchema)
    .output(AuthenticatorEmailStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEmailStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(AuthenticatorEmailStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorEmailStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        'use_global_settings?': type('boolean').describe(
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
        ),
        'host?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'username?': 'string',
        'password?': 'string',
        'use_tls?': 'boolean',
        'use_ssl?': 'boolean',
        'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'from_address?': type('string.email')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        'subject?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'token_expiry?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
        'template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(AuthenticatorEmailStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorEmailStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorEmailStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        'use_global_settings?': type('boolean').describe(
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
        ),
        'host?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'username?': 'string',
        'password?': 'string',
        'use_tls?': 'boolean',
        'use_ssl?': 'boolean',
        'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'from_address?': type('string.email')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        'subject?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'token_expiry?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
        'template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(AuthenticatorEmailStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEmailStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEndpointGdtc: t.procedure
    .input(
      type({
        'configure_flow?': 'string.uuid',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedAuthenticatorEndpointGDTCStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorEndpointGdtc: t.procedure
    .input(AuthenticatorEndpointGDTCStageRequestSchema)
    .output(AuthenticatorEndpointGDTCStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEndpointGdtcStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(AuthenticatorEndpointGDTCStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorEndpointGdtcStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        credentials: type({ '[string]': 'unknown' }),
      }),
    )
    .output(AuthenticatorEndpointGDTCStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorEndpointGdtcStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorEndpointGdtcStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        'credentials?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(AuthenticatorEndpointGDTCStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEndpointGdtcStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorSms: t.procedure
    .input(
      type({
        'account_sid?': 'string',
        'auth?': 'string',
        'auth_password?': 'string',
        'auth_type?': AuthTypeEnumSchema,
        'configure_flow?': 'string.uuid',
        'friendly_name?': 'string',
        'from_number?': 'string',
        'mapping?': 'string.uuid',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider?': ProviderEnumSchema,
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'verify_only?': 'boolean',
      }),
    )
    .output(PaginatedAuthenticatorSMSStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorSms: t.procedure
    .input(AuthenticatorSMSStageRequestSchema)
    .output(AuthenticatorSMSStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorSmsStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(AuthenticatorSMSStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorSmsStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        provider: ProviderEnumSchema,
        from_number: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        account_sid: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        auth: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'auth_password?': 'string',
        'auth_type?': AuthTypeEnumSchema,
        'verify_only?': type('boolean').describe(
          'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
        ),
        'mapping?': type('string.uuid | null').describe(
          'Optionally modify the payload being sent to custom providers.',
        ),
      }),
    )
    .output(AuthenticatorSMSStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorSmsStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorSmsStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        'provider?': ProviderEnumSchema,
        'from_number?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'account_sid?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'auth?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'auth_password?': 'string',
        'auth_type?': AuthTypeEnumSchema,
        'verify_only?': type('boolean').describe(
          'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
        ),
        'mapping?': type('string.uuid | null').describe(
          'Optionally modify the payload being sent to custom providers.',
        ),
      }),
    )
    .output(AuthenticatorSMSStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorSmsStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorStatic: t.procedure
    .input(
      type({
        'configure_flow?': 'string.uuid',
        'friendly_name?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'token_count?': 'number.integer',
        'token_length?': 'number.integer',
      }),
    )
    .output(PaginatedAuthenticatorStaticStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorStatic: t.procedure
    .input(AuthenticatorStaticStageRequestSchema)
    .output(AuthenticatorStaticStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorStaticStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(AuthenticatorStaticStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorStaticStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        'token_count?': 'number.integer >= 0 & number.integer <= 2147483647',
        'token_length?': 'number.integer >= 0 & number.integer <= 100',
      }),
    )
    .output(AuthenticatorStaticStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorStaticStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorStaticStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        'token_count?': 'number.integer >= 0 & number.integer <= 2147483647',
        'token_length?': 'number.integer >= 0 & number.integer <= 100',
      }),
    )
    .output(AuthenticatorStaticStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorStaticStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorTotp: t.procedure
    .input(
      type({
        'configure_flow?': 'string.uuid',
        'digits?': DigitsEnumSchema,
        'friendly_name?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
      }),
    )
    .output(PaginatedAuthenticatorTOTPStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorTotp: t.procedure
    .input(AuthenticatorTOTPStageRequestSchema)
    .output(AuthenticatorTOTPStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorTotpStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(AuthenticatorTOTPStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorTotpStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        digits: DigitsEnumSchema,
      }),
    )
    .output(AuthenticatorTOTPStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorTotpStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorTotpStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        'digits?': DigitsEnumSchema,
      }),
    )
    .output(AuthenticatorTOTPStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorTotpStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorValidate: t.procedure
    .input(
      type({
        'configuration_stages?': 'string.uuid[]',
        'name?': 'string',
        'not_configured_action?': NotConfiguredActionEnumSchema,
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedAuthenticatorValidateStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorValidate: t.procedure
    .input(AuthenticatorValidateStageRequestSchema)
    .output(AuthenticatorValidateStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorValidateStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(AuthenticatorValidateStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorValidateStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'not_configured_action?': NotConfiguredActionEnumSchema,
        'device_classes?': type(DeviceClassesEnumSchema)
          .array()
          .describe('Device classes which can be used to authenticate'),
        'configuration_stages?': type('string.uuid[]').describe(
          "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
        ),
        'last_auth_threshold?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "If any of the user's device has been used within this threshold, this stage will be skipped",
          ),
        'webauthn_user_verification?': UserVerificationEnumSchema.describe(
          'Enforce user verification for WebAuthn devices.',
        ),
        'webauthn_hints?': type(WebAuthnHintEnumSchema).array(),
        'webauthn_additional_accepted_origins?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('Additional trusted origins for WebAuthn authentication. Matched exactly.'),
        'webauthn_allowed_device_types?': 'string.uuid[]',
        'email_otp_throttling_factor?': 'number',
        'sms_otp_throttling_factor?': 'number',
        'totp_otp_throttling_factor?': 'number',
        'static_otp_throttling_factor?': 'number',
      }),
    )
    .output(AuthenticatorValidateStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorValidateStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorValidateStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'not_configured_action?': NotConfiguredActionEnumSchema,
        'device_classes?': type(DeviceClassesEnumSchema)
          .array()
          .describe('Device classes which can be used to authenticate'),
        'configuration_stages?': type('string.uuid[]').describe(
          "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
        ),
        'last_auth_threshold?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "If any of the user's device has been used within this threshold, this stage will be skipped",
          ),
        'webauthn_user_verification?': UserVerificationEnumSchema.describe(
          'Enforce user verification for WebAuthn devices.',
        ),
        'webauthn_hints?': type(WebAuthnHintEnumSchema).array(),
        'webauthn_additional_accepted_origins?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('Additional trusted origins for WebAuthn authentication. Matched exactly.'),
        'webauthn_allowed_device_types?': 'string.uuid[]',
        'email_otp_throttling_factor?': 'number',
        'sms_otp_throttling_factor?': 'number',
        'totp_otp_throttling_factor?': 'number',
        'static_otp_throttling_factor?': 'number',
      }),
    )
    .output(AuthenticatorValidateStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorValidateStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthn: t.procedure
    .input(
      type({
        'authenticator_attachment?': type(AuthenticatorAttachmentEnumSchema).or('null'),
        'configure_flow?': 'string.uuid',
        'device_type_restrictions?': 'string.uuid[]',
        'max_attempts?': 'number.integer',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'resident_key_requirement?': UserVerificationEnumSchema,
        'search?': 'string',
        'user_verification?': UserVerificationEnumSchema,
      }),
    )
    .output(PaginatedAuthenticatorWebAuthnStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorWebauthn: t.procedure
    .input(AuthenticatorWebAuthnStageRequestSchema)
    .output(AuthenticatorWebAuthnStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthnStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(AuthenticatorWebAuthnStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorWebauthnStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        'user_verification?': UserVerificationEnumSchema,
        'authenticator_attachment?': type(AuthenticatorAttachmentEnumSchema).or('null'),
        'resident_key_requirement?': UserVerificationEnumSchema,
        'hints?': type(WebAuthnHintEnumSchema).array(),
        'additional_accepted_origins?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('Additional trusted origins for WebAuthn registration. Matched exactly.'),
        'device_type_restrictions?': 'string.uuid[]',
        'max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(AuthenticatorWebAuthnStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorWebauthnStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorWebauthnStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': 'string',
        'user_verification?': UserVerificationEnumSchema,
        'authenticator_attachment?': type(AuthenticatorAttachmentEnumSchema).or('null'),
        'resident_key_requirement?': UserVerificationEnumSchema,
        'hints?': type(WebAuthnHintEnumSchema).array(),
        'additional_accepted_origins?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('Additional trusted origins for WebAuthn registration. Matched exactly.'),
        'device_type_restrictions?': 'string.uuid[]',
        'max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(AuthenticatorWebAuthnStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthnStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthnDeviceTypes: t.procedure
    .input(
      type({
        'aaguid?': 'string.uuid',
        'description?': 'string',
        'icon?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedWebAuthnDeviceTypeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthnDeviceTypesAaguid: t.procedure
    .input(type({ aaguid: 'string.uuid' }))
    .output(WebAuthnDeviceTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesCaptcha: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'public_key?': 'string',
        'search?': 'string',
      }),
    )
    .output(PaginatedCaptchaStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesCaptcha: t.procedure
    .input(CaptchaStageRequestSchema)
    .output(CaptchaStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesCaptchaStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(CaptchaStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesCaptchaStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        public_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Public key, acquired your captcha Provider.'),
        private_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Private key, acquired your captcha Provider.'),
        'js_url?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'api_url?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'request_content_type?': RequestContentTypeEnumSchema,
        'interactive?': 'boolean',
        'score_min_threshold?': 'number',
        'score_max_threshold?': 'number',
        'error_on_invalid_score?': type('boolean').describe(
          'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
        ),
      }),
    )
    .output(CaptchaStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesCaptchaStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesCaptchaStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'public_key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Public key, acquired your captcha Provider.'),
        'private_key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Private key, acquired your captcha Provider.'),
        'js_url?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'api_url?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'request_content_type?': RequestContentTypeEnumSchema,
        'interactive?': 'boolean',
        'score_min_threshold?': 'number',
        'score_max_threshold?': 'number',
        'error_on_invalid_score?': type('boolean').describe(
          'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
        ),
      }),
    )
    .output(CaptchaStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesCaptchaStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesConsent: t.procedure
    .input(
      type({
        'consent_expire_in?': 'string',
        'mode?': ConsentModeEnumSchema,
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
      }),
    )
    .output(PaginatedConsentStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesConsent: t.procedure
    .input(ConsentStageRequestSchema)
    .output(ConsentStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesConsentStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(ConsentStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesConsentStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'mode?': ConsentModeEnumSchema,
        'consent_expire_in?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).'),
      }),
    )
    .output(ConsentStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesConsentStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesConsentStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'mode?': ConsentModeEnumSchema,
        'consent_expire_in?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).'),
      }),
    )
    .output(ConsentStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesConsentStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDeny: t.procedure
    .input(
      type({
        'deny_message?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
      }),
    )
    .output(PaginatedDenyStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesDeny: t.procedure
    .input(DenyStageRequestSchema)
    .output(DenyStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDenyStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(DenyStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesDenyStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'deny_message?': 'string',
      }),
    )
    .output(DenyStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesDenyStageUuid: t.procedure.input(type({ stage_uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchStagesDenyStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'deny_message?': 'string',
      }),
    )
    .output(DenyStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDenyStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDummy: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'throw_error?': 'boolean',
      }),
    )
    .output(PaginatedDummyStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesDummy: t.procedure
    .input(DummyStageRequestSchema)
    .output(DummyStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDummyStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(DummyStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesDummyStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'throw_error?': 'boolean',
      }),
    )
    .output(DummyStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesDummyStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesDummyStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'throw_error?': 'boolean',
      }),
    )
    .output(DummyStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDummyStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEmail: t.procedure
    .input(
      type({
        'activate_user_on_success?': 'boolean',
        'from_address?': 'string',
        'host?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'port?': 'number.integer',
        'search?': 'string',
        'subject?': 'string',
        'template?': 'string',
        'timeout?': 'number.integer',
        'token_expiry?': 'string',
        'use_global_settings?': 'boolean',
        'use_ssl?': 'boolean',
        'use_tls?': 'boolean',
        'username?': 'string',
      }),
    )
    .output(PaginatedEmailStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesEmail: t.procedure
    .input(EmailStageRequestSchema)
    .output(EmailStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEmailStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(EmailStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesEmailStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'use_global_settings?': type('boolean').describe(
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
        ),
        'host?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'username?': 'string',
        'password?': 'string',
        'use_tls?': 'boolean',
        'use_ssl?': 'boolean',
        'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'from_address?': type('string.email')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        'token_expiry?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
        'subject?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'activate_user_on_success?': type('boolean').describe(
          'Activate users upon completion of stage.',
        ),
        'recovery_max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
        'recovery_cache_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
          ),
      }),
    )
    .output(EmailStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesEmailStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesEmailStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'use_global_settings?': type('boolean').describe(
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
        ),
        'host?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'username?': 'string',
        'password?': 'string',
        'use_tls?': 'boolean',
        'use_ssl?': 'boolean',
        'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'from_address?': type('string.email')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        'token_expiry?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
        'subject?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'activate_user_on_success?': type('boolean').describe(
          'Activate users upon completion of stage.',
        ),
        'recovery_max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
        'recovery_cache_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
          ),
      }),
    )
    .output(EmailStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEmailStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEmailTemplates: t.procedure.output(type(TypeCreateSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStagesEndpoints: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedEndpointStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesEndpoints: t.procedure
    .input(EndpointStageRequestSchema)
    .output(EndpointStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEndpointsStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(EndpointStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesEndpointsStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        connector: 'string.uuid',
        'mode?': StageModeEnumSchema,
      }),
    )
    .output(EndpointStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesEndpointsStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesEndpointsStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'connector?': 'string.uuid',
        'mode?': StageModeEnumSchema,
      }),
    )
    .output(EndpointStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEndpointsStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesIdentification: t.procedure
    .input(
      type({
        'captcha_stage?': 'string.uuid',
        'case_insensitive_matching?': 'boolean',
        'enrollment_flow?': 'string.uuid',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'password_stage?': 'string.uuid',
        'passwordless_flow?': 'string.uuid',
        'recovery_flow?': 'string.uuid',
        'search?': 'string',
        'show_matched_user?': 'boolean',
        'show_source_labels?': 'boolean',
        'webauthn_stage?': 'string.uuid',
      }),
    )
    .output(PaginatedIdentificationStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesIdentification: t.procedure
    .input(IdentificationStageRequestSchema)
    .output(IdentificationStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesIdentificationStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(IdentificationStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesIdentificationStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user_fields?': type(UserFieldsEnumSchema)
          .array()
          .describe(
            'Fields of the user object to match against. (Hold shift to select multiple options)',
          ),
        'password_stage?': type('string.uuid | null').describe(
          'When set, shows a password field, instead of showing the password field as separate step.',
        ),
        'captcha_stage?': type('string.uuid | null').describe(
          'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
        ),
        'case_insensitive_matching?': type('boolean').describe(
          'When enabled, user fields are matched regardless of their casing.',
        ),
        'show_matched_user?': type('boolean').describe(
          "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Optional enrollment flow, which is linked at the bottom of the page.',
        ),
        'recovery_flow?': type('string.uuid | null').describe(
          'Optional recovery flow, which is linked at the bottom of the page.',
        ),
        'passwordless_flow?': type('string.uuid | null').describe(
          'Optional passwordless flow, which is linked at the bottom of the page.',
        ),
        'sources?': type('string.uuid[]').describe('Specify which sources should be shown.'),
        'show_source_labels?': 'boolean',
        'pretend_user_exists?': type('boolean').describe(
          'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
        ),
        'enable_remember_me?': type('boolean').describe(
          "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
        ),
        'webauthn_stage?': type('string.uuid | null').describe(
          'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
        ),
      }),
    )
    .output(IdentificationStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesIdentificationStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesIdentificationStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user_fields?': type(UserFieldsEnumSchema)
          .array()
          .describe(
            'Fields of the user object to match against. (Hold shift to select multiple options)',
          ),
        'password_stage?': type('string.uuid | null').describe(
          'When set, shows a password field, instead of showing the password field as separate step.',
        ),
        'captcha_stage?': type('string.uuid | null').describe(
          'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
        ),
        'case_insensitive_matching?': type('boolean').describe(
          'When enabled, user fields are matched regardless of their casing.',
        ),
        'show_matched_user?': type('boolean').describe(
          "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Optional enrollment flow, which is linked at the bottom of the page.',
        ),
        'recovery_flow?': type('string.uuid | null').describe(
          'Optional recovery flow, which is linked at the bottom of the page.',
        ),
        'passwordless_flow?': type('string.uuid | null').describe(
          'Optional passwordless flow, which is linked at the bottom of the page.',
        ),
        'sources?': type('string.uuid[]').describe('Specify which sources should be shown.'),
        'show_source_labels?': 'boolean',
        'pretend_user_exists?': type('boolean').describe(
          'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
        ),
        'enable_remember_me?': type('boolean').describe(
          "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
        ),
        'webauthn_stage?': type('string.uuid | null').describe(
          'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
        ),
      }),
    )
    .output(IdentificationStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesIdentificationStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationInvitations: t.procedure
    .input(
      type({
        'created_by__username?': 'string',
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'flow__slug?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedInvitationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesInvitationInvitations: t.procedure
    .input(InvitationRequestSchema)
    .output(InvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationInvitationsInviteUuid: t.procedure
    .input(type({ invite_uuid: 'string.uuid' }))
    .output(InvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesInvitationInvitationsInviteUuid: t.procedure
    .input(
      type({
        invite_uuid: 'string.uuid',
        name: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'fixed_data?': type({ '[string]': 'unknown' }),
        'single_use?': type('boolean').describe(
          'When enabled, the invitation will be deleted after usage.',
        ),
        'flow?': type('string.uuid | null').describe(
          'When set, only the configured flow can use this invitation.',
        ),
      }),
    )
    .output(InvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesInvitationInvitationsInviteUuid: t.procedure
    .input(type({ invite_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesInvitationInvitationsInviteUuid: t.procedure
    .input(
      type({
        invite_uuid: 'string.uuid',
        'name?': type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'fixed_data?': type({ '[string]': 'unknown' }),
        'single_use?': type('boolean').describe(
          'When enabled, the invitation will be deleted after usage.',
        ),
        'flow?': type('string.uuid | null').describe(
          'When set, only the configured flow can use this invitation.',
        ),
      }),
    )
    .output(InvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesInvitationInvitationsInviteUuidSendEmail: t.procedure
    .input(
      type({
        invite_uuid: 'string.uuid',
        email_addresses: 'unknown[]',
        'cc_addresses?': 'unknown[]',
        'bcc_addresses?': 'unknown[]',
        'template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationInvitationsInviteUuidUsedBy: t.procedure
    .input(type({ invite_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationStages: t.procedure
    .input(
      type({
        'continue_flow_without_invitation?': 'boolean',
        'name?': 'string',
        'no_flows?': 'boolean',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
      }),
    )
    .output(PaginatedInvitationStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesInvitationStages: t.procedure
    .input(InvitationStageRequestSchema)
    .output(InvitationStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationStagesStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(InvitationStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesInvitationStagesStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'continue_flow_without_invitation?': type('boolean').describe(
          'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
        ),
      }),
    )
    .output(InvitationStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesInvitationStagesStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesInvitationStagesStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'continue_flow_without_invitation?': type('boolean').describe(
          'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
        ),
      }),
    )
    .output(InvitationStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationStagesStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesMtls: t.procedure
    .input(
      type({
        'cert_attribute?': CertAttributeEnumSchema,
        'certificate_authorities?': 'string.uuid[]',
        'mode?': StageModeEnumSchema,
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'user_attribute?': UserAttributeEnumSchema,
      }),
    )
    .output(PaginatedMutualTLSStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesMtls: t.procedure
    .input(MutualTLSStageRequestSchema)
    .output(MutualTLSStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesMtlsStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(MutualTLSStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesMtlsStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        mode: StageModeEnumSchema,
        'certificate_authorities?': type('string.uuid[]').describe(
          'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
        ),
        cert_attribute: CertAttributeEnumSchema,
        user_attribute: UserAttributeEnumSchema,
      }),
    )
    .output(MutualTLSStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesMtlsStageUuid: t.procedure.input(type({ stage_uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchStagesMtlsStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'mode?': StageModeEnumSchema,
        'certificate_authorities?': type('string.uuid[]').describe(
          'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
        ),
        'cert_attribute?': CertAttributeEnumSchema,
        'user_attribute?': UserAttributeEnumSchema,
      }),
    )
    .output(MutualTLSStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesMtlsStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPassword: t.procedure
    .input(
      type({
        'allow_show_password?': 'boolean',
        'configure_flow?': 'string.uuid',
        'failed_attempts_before_cancel?': 'number.integer',
        'failed_attempts_before_lockout?': 'number.integer',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedPasswordStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesPassword: t.procedure
    .input(PasswordStageRequestSchema)
    .output(PasswordStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPasswordStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(PasswordStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesPasswordStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        backends: type(BackendsEnumSchema)
          .array()
          .describe('Selection of backends to test the password against.'),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'failed_attempts_before_cancel?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
        ),
        'failed_attempts_before_lockout?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
          "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
        ),
        'last_attempt_warning_message?': type('string').describe(
          'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
        ),
        'lockout_message?': type('string').describe(
          "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
        ),
        'allow_show_password?': type('boolean').describe(
          "When enabled, provides a 'show password' button with the password input field.",
        ),
      }),
    )
    .output(PasswordStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesPasswordStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesPasswordStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'backends?': type(BackendsEnumSchema)
          .array()
          .describe('Selection of backends to test the password against.'),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'failed_attempts_before_cancel?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
        ),
        'failed_attempts_before_lockout?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
          "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
        ),
        'last_attempt_warning_message?': type('string').describe(
          'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
        ),
        'lockout_message?': type('string').describe(
          "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
        ),
        'allow_show_password?': type('boolean').describe(
          "When enabled, provides a 'show password' button with the password input field.",
        ),
      }),
    )
    .output(PasswordStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPasswordStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptPrompts: t.procedure
    .input(
      type({
        'field_key?': 'string',
        'label?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'placeholder?': 'string',
        'search?': 'string',
        'type?': PromptTypeEnumSchema,
      }),
    )
    .output(PaginatedPromptListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesPromptPrompts: t.procedure
    .input(PromptRequestSchema)
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptPromptsPromptUuid: t.procedure
    .input(type({ prompt_uuid: 'string.uuid' }))
    .output(PromptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesPromptPromptsPromptUuid: t.procedure
    .input(
      type({
        prompt_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        field_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of the form field, also used to store the value'),
        label: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        type: PromptTypeEnumSchema,
        'required?': 'boolean',
        'placeholder?': type('string').describe(
          'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
        ),
        'initial_value?': type('string').describe(
          'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
        ),
        'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sub_text?': 'string',
        'placeholder_expression?': 'boolean',
        'initial_value_expression?': 'boolean',
      }),
    )
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesPromptPromptsPromptUuid: t.procedure
    .input(type({ prompt_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesPromptPromptsPromptUuid: t.procedure
    .input(
      type({
        prompt_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'field_key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of the form field, also used to store the value'),
        'label?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'type?': PromptTypeEnumSchema,
        'required?': 'boolean',
        'placeholder?': type('string').describe(
          'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
        ),
        'initial_value?': type('string').describe(
          'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
        ),
        'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sub_text?': 'string',
        'placeholder_expression?': 'boolean',
        'initial_value_expression?': 'boolean',
      }),
    )
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptPromptsPromptUuidUsedBy: t.procedure
    .input(type({ prompt_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesPromptPromptsPreview: t.procedure
    .input(PromptRequestSchema)
    .output(PromptChallengeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptStages: t.procedure
    .input(
      type({
        'fields?': 'string.uuid[]',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'validation_policies?': 'string.uuid[]',
      }),
    )
    .output(PaginatedPromptStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesPromptStages: t.procedure
    .input(PromptStageRequestSchema)
    .output(PromptStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptStagesStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(PromptStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesPromptStagesStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        fields: 'string.uuid[]',
        'validation_policies?': 'string.uuid[]',
      }),
    )
    .output(PromptStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesPromptStagesStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesPromptStagesStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'fields?': 'string.uuid[]',
        'validation_policies?': 'string.uuid[]',
      }),
    )
    .output(PromptStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptStagesStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesRedirect: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedRedirectStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesRedirect: t.procedure
    .input(RedirectStageRequestSchema)
    .output(RedirectStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesRedirectStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(RedirectStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesRedirectStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'keep_context?': 'boolean',
        mode: RedirectStageModeEnumSchema,
        'target_static?': 'string',
        'target_flow?': 'string.uuid | null',
      }),
    )
    .output(RedirectStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesRedirectStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesRedirectStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'keep_context?': 'boolean',
        'mode?': RedirectStageModeEnumSchema,
        'target_static?': 'string',
        'target_flow?': 'string.uuid | null',
      }),
    )
    .output(RedirectStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesRedirectStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesSource: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'resume_timeout?': 'string',
        'search?': 'string',
        'source?': 'string.uuid',
        'stage_uuid?': 'string.uuid',
      }),
    )
    .output(PaginatedSourceStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesSource: t.procedure
    .input(SourceStageRequestSchema)
    .output(SourceStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesSourceStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(SourceStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesSourceStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        source: 'string.uuid',
        'resume_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'resume_on_match_failures?': type(ResumeOnMatchFailuresEnumSchema)
          .array()
          .describe('Source matching failure reasons for which the flow should resume.'),
      }),
    )
    .output(SourceStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesSourceStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesSourceStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'source?': 'string.uuid',
        'resume_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'resume_on_match_failures?': type(ResumeOnMatchFailuresEnumSchema)
          .array()
          .describe('Source matching failure reasons for which the flow should resume.'),
      }),
    )
    .output(SourceStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesSourceStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserDelete: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
      }),
    )
    .output(PaginatedUserDeleteStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesUserDelete: t.procedure
    .input(UserDeleteStageRequestSchema)
    .output(UserDeleteStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserDeleteStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(UserDeleteStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesUserDeleteStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserDeleteStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesUserDeleteStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesUserDeleteStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserDeleteStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserDeleteStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLogin: t.procedure
    .input(
      type({
        'geoip_binding?': GeoipBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured GeoIP location\n\n',
        ),
        'name?': 'string',
        'network_binding?': NetworkBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured network\n\n',
        ),
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'remember_device?': 'string',
        'remember_me_offset?': 'string',
        'search?': 'string',
        'session_duration?': 'string',
        'stage_uuid?': 'string.uuid',
        'terminate_other_sessions?': 'boolean',
      }),
    )
    .output(PaginatedUserLoginStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesUserLogin: t.procedure
    .input(UserLoginStageRequestSchema)
    .output(UserLoginStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLoginStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(UserLoginStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesUserLoginStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'session_duration?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'terminate_other_sessions?': type('boolean').describe(
          'Terminate all other sessions of the user logging in.',
        ),
        'remember_me_offset?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'network_binding?': NetworkBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured network',
        ),
        'geoip_binding?': GeoipBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured GeoIP location',
        ),
        'remember_device?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
      }),
    )
    .output(UserLoginStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesUserLoginStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesUserLoginStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'session_duration?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'terminate_other_sessions?': type('boolean').describe(
          'Terminate all other sessions of the user logging in.',
        ),
        'remember_me_offset?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'network_binding?': NetworkBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured network',
        ),
        'geoip_binding?': GeoipBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured GeoIP location',
        ),
        'remember_device?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
      }),
    )
    .output(UserLoginStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLoginStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLogout: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
      }),
    )
    .output(PaginatedUserLogoutStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesUserLogout: t.procedure
    .input(UserLogoutStageRequestSchema)
    .output(UserLogoutStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLogoutStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(UserLogoutStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesUserLogoutStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserLogoutStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesUserLogoutStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesUserLogoutStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserLogoutStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLogoutStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserWrite: t.procedure
    .input(
      type({
        'create_users_as_inactive?': 'boolean',
        'create_users_group?': 'string.uuid',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'user_creation_mode?': UserCreationModeEnumSchema,
        'user_path_template?': 'string',
        'user_type?': UserTypeEnumSchema,
      }),
    )
    .output(PaginatedUserWriteStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesUserWrite: t.procedure
    .input(UserWriteStageRequestSchema)
    .output(UserWriteStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserWriteStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(UserWriteStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesUserWriteStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user_creation_mode?': UserCreationModeEnumSchema,
        'create_users_as_inactive?': type('boolean').describe(
          'When set, newly created users are inactive and cannot login.',
        ),
        'create_users_group?': type('string.uuid | null').describe(
          'Optionally add newly created users to this group.',
        ),
        'user_type?': UserTypeEnumSchema,
        'user_path_template?': 'string',
      }),
    )
    .output(UserWriteStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesUserWriteStageUuid: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesUserWriteStageUuid: t.procedure
    .input(
      type({
        stage_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user_creation_mode?': UserCreationModeEnumSchema,
        'create_users_as_inactive?': type('boolean').describe(
          'When set, newly created users are inactive and cannot login.',
        ),
        'create_users_group?': type('string.uuid | null').describe(
          'Optionally add newly created users to this group.',
        ),
        'user_type?': UserTypeEnumSchema,
        'user_path_template?': 'string',
      }),
    )
    .output(UserWriteStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserWriteStageUuidUsedBy: t.procedure
    .input(type({ stage_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
