import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AccountLockdownStageRequestSchema,
  AuthTypeEnumSchema,
  AuthenticatorAttachmentEnumSchema,
  AuthenticatorDuoStageManualDeviceImportRequestSchema,
  AuthenticatorDuoStageRequestSchema,
  AuthenticatorEmailStageRequestSchema,
  AuthenticatorEndpointGDTCStageRequestSchema,
  AuthenticatorSMSStageRequestSchema,
  AuthenticatorStaticStageRequestSchema,
  AuthenticatorTOTPStageRequestSchema,
  AuthenticatorValidateStageRequestSchema,
  AuthenticatorWebAuthnStageRequestSchema,
  CaptchaStageRequestSchema,
  CertAttributeEnumSchema,
  ConsentModeEnumSchema,
  ConsentStageRequestSchema,
  DenyStageRequestSchema,
  DigitsEnumSchema,
  DummyStageRequestSchema,
  EmailStageRequestSchema,
  EndpointStageRequestSchema,
  GeoipBindingEnumSchema,
  IdentificationStageRequestSchema,
  InvitationRequestSchema,
  InvitationSendEmailRequestSchema,
  InvitationStageRequestSchema,
  MutualTLSStageRequestSchema,
  NetworkBindingEnumSchema,
  NotConfiguredActionEnumSchema,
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
  PromptRequestSchema,
  PromptStageRequestSchema,
  PromptTypeEnumSchema,
  ProviderEnumSchema,
  RedirectStageRequestSchema,
  SourceStageRequestSchema,
  StageModeEnumSchema,
  UserAttributeEnumSchema,
  UserCreationModeEnumSchema,
  UserDeleteStageRequestSchema,
  UserLoginStageRequestSchema,
  UserLogoutStageRequestSchema,
  UserTypeEnumSchema,
  UserVerificationEnumSchema,
  UserWriteStageRequestSchema,
} from '../components'

export const stagesHandler = new Hono()
  .get(
    '/stages/account_lockdown/',
    sValidator(
      'query',
      type({
        'deactivate_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'delete_sessions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'revoke_tokens?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'self_service_completion_flow?': 'string.uuid',
        'set_unusable_password?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'stage_uuid?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/account_lockdown/',
    sValidator('json', AccountLockdownStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/account_lockdown/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/account_lockdown/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', AccountLockdownStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/account_lockdown/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/account_lockdown/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedAccountLockdownStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/account_lockdown/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/all/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/all/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/all/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/all/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/stages/all/types/', (c) => { throw new Error('Not implemented') })
  .get('/stages/all/user_settings/', (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/authenticator/duo/',
    sValidator(
      'query',
      type({
        'api_hostname?': 'string',
        'client_id?': 'string',
        'configure_flow?': 'string.uuid',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/duo/',
    sValidator('json', AuthenticatorDuoStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/duo/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/duo/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', AuthenticatorDuoStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/duo/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/duo/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedAuthenticatorDuoStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/duo/:stage_uuid/enrollment_status/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/duo/:stage_uuid/import_device_manual/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', AuthenticatorDuoStageManualDeviceImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/duo/:stage_uuid/import_devices_automatic/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/duo/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/email/',
    sValidator(
      'query',
      type({
        'configure_flow?': 'string.uuid',
        'friendly_name?': 'string',
        'from_address?': 'string',
        'host?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'password?': 'string',
        'port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'subject?': 'string',
        'template?': 'string',
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'token_expiry?': 'string',
        'use_global_settings?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use_ssl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'use_tls?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/email/',
    sValidator('json', AuthenticatorEmailStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/email/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/email/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', AuthenticatorEmailStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/email/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/email/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedAuthenticatorEmailStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/email/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/endpoint_gdtc/',
    sValidator(
      'query',
      type({
        'configure_flow?': 'string.uuid',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/endpoint_gdtc/',
    sValidator('json', AuthenticatorEndpointGDTCStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', AuthenticatorEndpointGDTCStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedAuthenticatorEndpointGDTCStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/sms/',
    sValidator(
      'query',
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
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': ProviderEnumSchema,
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'verify_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/sms/',
    sValidator('json', AuthenticatorSMSStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/sms/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/sms/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', AuthenticatorSMSStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/sms/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/sms/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedAuthenticatorSMSStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/sms/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/static/',
    sValidator(
      'query',
      type({
        'configure_flow?': 'string.uuid',
        'friendly_name?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'token_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'token_length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/static/',
    sValidator('json', AuthenticatorStaticStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/static/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/static/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', AuthenticatorStaticStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/static/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/static/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedAuthenticatorStaticStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/static/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/totp/',
    sValidator(
      'query',
      type({
        'configure_flow?': 'string.uuid',
        'digits?': DigitsEnumSchema,
        'friendly_name?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/totp/',
    sValidator('json', AuthenticatorTOTPStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/totp/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/totp/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', AuthenticatorTOTPStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/totp/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/totp/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedAuthenticatorTOTPStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/totp/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/validate/',
    sValidator(
      'query',
      type({
        'configuration_stages?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'name?': 'string',
        'not_configured_action?': NotConfiguredActionEnumSchema,
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/validate/',
    sValidator('json', AuthenticatorValidateStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/validate/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/validate/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', AuthenticatorValidateStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/validate/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/validate/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedAuthenticatorValidateStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/validate/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn/',
    sValidator(
      'query',
      type({
        'authenticator_attachment?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(AuthenticatorAttachmentEnumSchema).or('null'),
        ),
        'configure_flow?': 'string.uuid',
        'device_type_restrictions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'max_attempts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resident_key_requirement?': UserVerificationEnumSchema,
        'search?': 'string',
        'user_verification?': UserVerificationEnumSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/webauthn/',
    sValidator('json', AuthenticatorWebAuthnStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/webauthn/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', AuthenticatorWebAuthnStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/webauthn/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/webauthn/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedAuthenticatorWebAuthnStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn_device_types/',
    sValidator(
      'query',
      type({
        'aaguid?': 'string.uuid',
        'description?': 'string',
        'icon?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn_device_types/:aaguid/',
    sValidator('param', type({ aaguid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/captcha/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'public_key?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/captcha/', sValidator('json', CaptchaStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/captcha/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/captcha/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', CaptchaStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/captcha/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/captcha/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedCaptchaStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/captcha/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/consent/',
    sValidator(
      'query',
      type({
        'consent_expire_in?': 'string',
        'mode?': ConsentModeEnumSchema,
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/consent/', sValidator('json', ConsentStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/consent/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/consent/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', ConsentStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/consent/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/consent/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedConsentStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/consent/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/deny/',
    sValidator(
      'query',
      type({
        'deny_message?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/deny/', sValidator('json', DenyStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/deny/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/deny/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', DenyStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/deny/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/deny/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedDenyStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/deny/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/dummy/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'throw_error?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/dummy/', sValidator('json', DummyStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/dummy/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/dummy/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', DummyStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/dummy/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/dummy/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedDummyStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/dummy/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/email/',
    sValidator(
      'query',
      type({
        'activate_user_on_success?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'from_address?': 'string',
        'host?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'subject?': 'string',
        'template?': 'string',
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'token_expiry?': 'string',
        'use_global_settings?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use_ssl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'use_tls?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/email/', sValidator('json', EmailStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/email/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/email/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', EmailStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/email/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/email/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedEmailStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/email/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/stages/email/templates/', (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/endpoints/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/endpoints/', sValidator('json', EndpointStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/endpoints/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/endpoints/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', EndpointStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/endpoints/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/endpoints/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedEndpointStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/endpoints/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/identification/',
    sValidator(
      'query',
      type({
        'captcha_stage?': 'string.uuid',
        'case_insensitive_matching?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enrollment_flow?': 'string.uuid',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'password_stage?': 'string.uuid',
        'passwordless_flow?': 'string.uuid',
        'recovery_flow?': 'string.uuid',
        'search?': 'string',
        'show_matched_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'show_source_labels?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'webauthn_stage?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/identification/', sValidator('json', IdentificationStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/identification/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/identification/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', IdentificationStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/identification/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/identification/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedIdentificationStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/identification/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/invitations/',
    sValidator(
      'query',
      type({
        'created_by__username?': 'string',
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'flow__slug?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/invitation/invitations/', sValidator('json', InvitationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/invitation/invitations/:invite_uuid/',
    sValidator('param', type({ invite_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/invitation/invitations/:invite_uuid/',
    sValidator('param', type({ invite_uuid: 'string.uuid' })),
    sValidator('json', InvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/invitation/invitations/:invite_uuid/',
    sValidator('param', type({ invite_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/invitation/invitations/:invite_uuid/',
    sValidator('param', type({ invite_uuid: 'string.uuid' })),
    sValidator('json', PatchedInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/invitation/invitations/:invite_uuid/send_email/',
    sValidator('param', type({ invite_uuid: 'string.uuid' })),
    sValidator('json', InvitationSendEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/invitations/:invite_uuid/used_by/',
    sValidator('param', type({ invite_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/stages/',
    sValidator(
      'query',
      type({
        'continue_flow_without_invitation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'name?': 'string',
        'no_flows?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/invitation/stages/', sValidator('json', InvitationStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/invitation/stages/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/invitation/stages/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', InvitationStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/invitation/stages/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/invitation/stages/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedInvitationStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/stages/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/mtls/',
    sValidator(
      'query',
      type({
        'cert_attribute?': CertAttributeEnumSchema,
        'certificate_authorities?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'mode?': StageModeEnumSchema,
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'user_attribute?': UserAttributeEnumSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/mtls/', sValidator('json', MutualTLSStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/mtls/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/mtls/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', MutualTLSStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/mtls/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/mtls/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedMutualTLSStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/mtls/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/password/',
    sValidator(
      'query',
      type({
        'allow_show_password?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'configure_flow?': 'string.uuid',
        'failed_attempts_before_cancel?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'failed_attempts_before_lockout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/password/', sValidator('json', PasswordStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/password/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/password/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PasswordStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/password/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/password/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedPasswordStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/password/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/prompts/',
    sValidator(
      'query',
      type({
        'field_key?': 'string',
        'label?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'placeholder?': 'string',
        'search?': 'string',
        'type?': PromptTypeEnumSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/prompt/prompts/', sValidator('json', PromptRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/prompt/prompts/:prompt_uuid/',
    sValidator('param', type({ prompt_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/prompt/prompts/:prompt_uuid/',
    sValidator('param', type({ prompt_uuid: 'string.uuid' })),
    sValidator('json', PromptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/prompt/prompts/:prompt_uuid/',
    sValidator('param', type({ prompt_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/prompt/prompts/:prompt_uuid/',
    sValidator('param', type({ prompt_uuid: 'string.uuid' })),
    sValidator('json', PatchedPromptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/prompts/:prompt_uuid/used_by/',
    sValidator('param', type({ prompt_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/prompt/prompts/preview/', sValidator('json', PromptRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/prompt/stages/',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'validation_policies?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/prompt/stages/', sValidator('json', PromptStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/prompt/stages/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/prompt/stages/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PromptStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/prompt/stages/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/prompt/stages/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedPromptStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/stages/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/redirect/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/redirect/', sValidator('json', RedirectStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/redirect/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/redirect/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', RedirectStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/redirect/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/redirect/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedRedirectStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/redirect/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/source/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resume_timeout?': 'string',
        'search?': 'string',
        'source?': 'string.uuid',
        'stage_uuid?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/source/', sValidator('json', SourceStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/source/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/source/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', SourceStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/source/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/source/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedSourceStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/source/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_delete/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/user_delete/', sValidator('json', UserDeleteStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/user_delete/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/user_delete/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', UserDeleteStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/user_delete/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/user_delete/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedUserDeleteStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_delete/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_login/',
    sValidator(
      'query',
      type({
        'geoip_binding?': GeoipBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured GeoIP location\n\n',
        ),
        'name?': 'string',
        'network_binding?': NetworkBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured network\n\n',
        ),
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'remember_device?': 'string',
        'remember_me_offset?': 'string',
        'search?': 'string',
        'session_duration?': 'string',
        'stage_uuid?': 'string.uuid',
        'terminate_other_sessions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/user_login/', sValidator('json', UserLoginStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/user_login/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/user_login/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', UserLoginStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/user_login/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/user_login/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedUserLoginStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_login/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_logout/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/user_logout/', sValidator('json', UserLogoutStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/user_logout/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/user_logout/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', UserLogoutStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/user_logout/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/user_logout/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedUserLogoutStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_logout/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_write/',
    sValidator(
      'query',
      type({
        'create_users_as_inactive?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'create_users_group?': 'string.uuid',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'stage_uuid?': 'string.uuid',
        'user_creation_mode?': UserCreationModeEnumSchema,
        'user_path_template?': 'string',
        'user_type?': UserTypeEnumSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stages/user_write/', sValidator('json', UserWriteStageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/user_write/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/user_write/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', UserWriteStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/user_write/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/user_write/:stage_uuid/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    sValidator('json', PatchedUserWriteStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_write/:stage_uuid/used_by/',
    sValidator('param', type({ stage_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
