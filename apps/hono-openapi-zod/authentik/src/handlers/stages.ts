import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountLockdownStageSchema,
  AccountLockdownStageRequestSchema,
  AuthTypeEnumSchema,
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
  CaptchaStageSchema,
  CaptchaStageRequestSchema,
  CertAttributeEnumSchema,
  ConsentModeEnumSchema,
  ConsentStageSchema,
  ConsentStageRequestSchema,
  DenyStageSchema,
  DenyStageRequestSchema,
  DigitsEnumSchema,
  DummyStageSchema,
  DummyStageRequestSchema,
  DuoDeviceEnrollmentStatusSchema,
  EmailStageSchema,
  EmailStageRequestSchema,
  EndpointStageSchema,
  EndpointStageRequestSchema,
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
  PromptSchema,
  PromptChallengeSchema,
  PromptRequestSchema,
  PromptStageSchema,
  PromptStageRequestSchema,
  PromptTypeEnumSchema,
  ProviderEnumSchema,
  RedirectStageSchema,
  RedirectStageRequestSchema,
  SourceStageSchema,
  SourceStageRequestSchema,
  StageSchema,
  StageModeEnumSchema,
  TypeCreateSchema,
  UsedBySchema,
  UserAttributeEnumSchema,
  UserCreationModeEnumSchema,
  UserDeleteStageSchema,
  UserDeleteStageRequestSchema,
  UserLoginStageSchema,
  UserLoginStageRequestSchema,
  UserLogoutStageSchema,
  UserLogoutStageRequestSchema,
  UserSettingSchema,
  UserTypeEnumSchema,
  UserVerificationEnumSchema,
  UserWriteStageSchema,
  UserWriteStageRequestSchema,
  WebAuthnDeviceTypeSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const stagesHandler = new Hono()
  .get(
    '/stages/account_lockdown/',
    describeRoute({
      operationId: 'stages_account_lockdown_list',
      description: 'AccountLockdownStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedAccountLockdownStageListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        deactivate_user: z.stringbool().exactOptional(),
        delete_sessions: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        revoke_tokens: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        self_service_completion_flow: z.uuid().exactOptional(),
        set_unusable_password: z.stringbool().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/account_lockdown/',
    describeRoute({
      operationId: 'stages_account_lockdown_create',
      description: 'AccountLockdownStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AccountLockdownStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', AccountLockdownStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/account_lockdown/:stage_uuid/',
    describeRoute({
      operationId: 'stages_account_lockdown_retrieve',
      description: 'AccountLockdownStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountLockdownStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/account_lockdown/:stage_uuid/',
    describeRoute({
      operationId: 'stages_account_lockdown_update',
      description: 'AccountLockdownStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountLockdownStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', AccountLockdownStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/account_lockdown/:stage_uuid/',
    describeRoute({
      operationId: 'stages_account_lockdown_destroy',
      description: 'AccountLockdownStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/account_lockdown/:stage_uuid/',
    describeRoute({
      operationId: 'stages_account_lockdown_partial_update',
      description: 'AccountLockdownStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountLockdownStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedAccountLockdownStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/account_lockdown/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_account_lockdown_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/all/',
    describeRoute({
      operationId: 'stages_all_list',
      description: 'Stage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/all/:stage_uuid/',
    describeRoute({
      operationId: 'stages_all_retrieve',
      description: 'Stage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/all/:stage_uuid/',
    describeRoute({
      operationId: 'stages_all_destroy',
      description: 'Stage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/all/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_all_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/all/types/',
    describeRoute({
      operationId: 'stages_all_types_list',
      description: 'Get all creatable types',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TypeCreateSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/all/user_settings/',
    describeRoute({
      operationId: 'stages_all_user_settings_list',
      description: 'Get all stages the user can configure',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UserSettingSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/duo/',
    describeRoute({
      operationId: 'stages_authenticator_duo_list',
      description: 'AuthenticatorDuoStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedAuthenticatorDuoStageListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        api_hostname: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        configure_flow: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/duo/',
    describeRoute({
      operationId: 'stages_authenticator_duo_create',
      description: 'AuthenticatorDuoStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AuthenticatorDuoStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', AuthenticatorDuoStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/duo/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_duo_retrieve',
      description: 'AuthenticatorDuoStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorDuoStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/duo/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_duo_update',
      description: 'AuthenticatorDuoStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorDuoStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', AuthenticatorDuoStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/duo/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_duo_destroy',
      description: 'AuthenticatorDuoStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/duo/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_duo_partial_update',
      description: 'AuthenticatorDuoStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorDuoStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedAuthenticatorDuoStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/duo/:stage_uuid/enrollment_status/',
    describeRoute({
      operationId: 'stages_authenticator_duo_enrollment_status_create',
      description: 'Check enrollment status of user details in current session',
      tags: ['stages'],
      security: [{}],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DuoDeviceEnrollmentStatusSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/duo/:stage_uuid/import_device_manual/',
    describeRoute({
      operationId: 'stages_authenticator_duo_import_device_manual_create',
      description: 'Import duo devices into authentik',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Enrollment successful' },
        '400': { description: 'Bad request' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', AuthenticatorDuoStageManualDeviceImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/duo/:stage_uuid/import_devices_automatic/',
    describeRoute({
      operationId: 'stages_authenticator_duo_import_devices_automatic_create',
      description: 'Import duo devices into authentik',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(AuthenticatorDuoStageDeviceImportResponseSchema),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/duo/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_authenticator_duo_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/email/',
    describeRoute({
      operationId: 'stages_authenticator_email_list',
      description: 'AuthenticatorEmailStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedAuthenticatorEmailStageListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        configure_flow: z.uuid().exactOptional(),
        friendly_name: z.string().exactOptional(),
        from_address: z.string().exactOptional(),
        host: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        password: z.string().exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        subject: z.string().exactOptional(),
        template: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token_expiry: z.string().exactOptional(),
        use_global_settings: z.stringbool().exactOptional(),
        use_ssl: z.stringbool().exactOptional(),
        use_tls: z.stringbool().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/email/',
    describeRoute({
      operationId: 'stages_authenticator_email_create',
      description: 'AuthenticatorEmailStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AuthenticatorEmailStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', AuthenticatorEmailStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/email/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_email_retrieve',
      description: 'AuthenticatorEmailStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorEmailStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/email/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_email_update',
      description: 'AuthenticatorEmailStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorEmailStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', AuthenticatorEmailStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/email/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_email_destroy',
      description: 'AuthenticatorEmailStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/email/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_email_partial_update',
      description: 'AuthenticatorEmailStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorEmailStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedAuthenticatorEmailStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/email/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_authenticator_email_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/endpoint_gdtc/',
    describeRoute({
      operationId: 'stages_authenticator_endpoint_gdtc_list',
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(PaginatedAuthenticatorEndpointGDTCStageListSchema),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        configure_flow: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/endpoint_gdtc/',
    describeRoute({
      operationId: 'stages_authenticator_endpoint_gdtc_create',
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(AuthenticatorEndpointGDTCStageSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', AuthenticatorEndpointGDTCStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_endpoint_gdtc_retrieve',
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AuthenticatorEndpointGDTCStageSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_endpoint_gdtc_update',
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AuthenticatorEndpointGDTCStageSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', AuthenticatorEndpointGDTCStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_endpoint_gdtc_destroy',
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_endpoint_gdtc_partial_update',
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AuthenticatorEndpointGDTCStageSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedAuthenticatorEndpointGDTCStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_authenticator_endpoint_gdtc_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/sms/',
    describeRoute({
      operationId: 'stages_authenticator_sms_list',
      description: 'AuthenticatorSMSStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedAuthenticatorSMSStageListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        account_sid: z.string().exactOptional(),
        auth: z.string().exactOptional(),
        auth_password: z.string().exactOptional(),
        auth_type: AuthTypeEnumSchema.exactOptional(),
        configure_flow: z.uuid().exactOptional(),
        friendly_name: z.string().exactOptional(),
        from_number: z.string().exactOptional(),
        mapping: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: ProviderEnumSchema.exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        verify_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/sms/',
    describeRoute({
      operationId: 'stages_authenticator_sms_create',
      description: 'AuthenticatorSMSStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AuthenticatorSMSStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', AuthenticatorSMSStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/sms/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_sms_retrieve',
      description: 'AuthenticatorSMSStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorSMSStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/sms/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_sms_update',
      description: 'AuthenticatorSMSStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorSMSStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', AuthenticatorSMSStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/sms/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_sms_destroy',
      description: 'AuthenticatorSMSStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/sms/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_sms_partial_update',
      description: 'AuthenticatorSMSStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorSMSStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedAuthenticatorSMSStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/sms/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_authenticator_sms_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/static/',
    describeRoute({
      operationId: 'stages_authenticator_static_list',
      description: 'AuthenticatorStaticStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedAuthenticatorStaticStageListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        configure_flow: z.uuid().exactOptional(),
        friendly_name: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        token_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/static/',
    describeRoute({
      operationId: 'stages_authenticator_static_create',
      description: 'AuthenticatorStaticStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AuthenticatorStaticStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', AuthenticatorStaticStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/static/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_static_retrieve',
      description: 'AuthenticatorStaticStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorStaticStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/static/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_static_update',
      description: 'AuthenticatorStaticStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorStaticStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', AuthenticatorStaticStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/static/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_static_destroy',
      description: 'AuthenticatorStaticStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/static/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_static_partial_update',
      description: 'AuthenticatorStaticStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorStaticStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedAuthenticatorStaticStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/static/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_authenticator_static_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/totp/',
    describeRoute({
      operationId: 'stages_authenticator_totp_list',
      description: 'AuthenticatorTOTPStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedAuthenticatorTOTPStageListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        configure_flow: z.uuid().exactOptional(),
        digits: DigitsEnumSchema.exactOptional(),
        friendly_name: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/totp/',
    describeRoute({
      operationId: 'stages_authenticator_totp_create',
      description: 'AuthenticatorTOTPStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AuthenticatorTOTPStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', AuthenticatorTOTPStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/totp/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_totp_retrieve',
      description: 'AuthenticatorTOTPStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorTOTPStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/totp/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_totp_update',
      description: 'AuthenticatorTOTPStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorTOTPStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', AuthenticatorTOTPStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/totp/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_totp_destroy',
      description: 'AuthenticatorTOTPStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/totp/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_totp_partial_update',
      description: 'AuthenticatorTOTPStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorTOTPStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedAuthenticatorTOTPStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/totp/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_authenticator_totp_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/validate/',
    describeRoute({
      operationId: 'stages_authenticator_validate_list',
      description: 'AuthenticatorValidateStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedAuthenticatorValidateStageListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        configuration_stages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        not_configured_action: NotConfiguredActionEnumSchema.exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/validate/',
    describeRoute({
      operationId: 'stages_authenticator_validate_create',
      description: 'AuthenticatorValidateStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AuthenticatorValidateStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', AuthenticatorValidateStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/validate/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_validate_retrieve',
      description: 'AuthenticatorValidateStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorValidateStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/validate/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_validate_update',
      description: 'AuthenticatorValidateStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorValidateStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', AuthenticatorValidateStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/validate/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_validate_destroy',
      description: 'AuthenticatorValidateStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/validate/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_validate_partial_update',
      description: 'AuthenticatorValidateStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorValidateStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedAuthenticatorValidateStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/validate/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_authenticator_validate_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn/',
    describeRoute({
      operationId: 'stages_authenticator_webauthn_list',
      description: 'AuthenticatorWebAuthnStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedAuthenticatorWebAuthnStageListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        authenticator_attachment: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            AuthenticatorAttachmentEnumSchema.nullable(),
          )
          .exactOptional(),
        configure_flow: z.uuid().exactOptional(),
        device_type_restrictions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        max_attempts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resident_key_requirement: UserVerificationEnumSchema.exactOptional(),
        search: z.string().exactOptional(),
        user_verification: UserVerificationEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/webauthn/',
    describeRoute({
      operationId: 'stages_authenticator_webauthn_create',
      description: 'AuthenticatorWebAuthnStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AuthenticatorWebAuthnStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', AuthenticatorWebAuthnStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_webauthn_retrieve',
      description: 'AuthenticatorWebAuthnStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorWebAuthnStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/webauthn/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_webauthn_update',
      description: 'AuthenticatorWebAuthnStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorWebAuthnStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', AuthenticatorWebAuthnStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/webauthn/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_webauthn_destroy',
      description: 'AuthenticatorWebAuthnStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/webauthn/:stage_uuid/',
    describeRoute({
      operationId: 'stages_authenticator_webauthn_partial_update',
      description: 'AuthenticatorWebAuthnStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatorWebAuthnStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedAuthenticatorWebAuthnStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_authenticator_webauthn_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn_device_types/',
    describeRoute({
      operationId: 'stages_authenticator_webauthn_device_types_list',
      description: 'WebAuthnDeviceType Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedWebAuthnDeviceTypeListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        aaguid: z.uuid().exactOptional(),
        description: z.string().exactOptional(),
        icon: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn_device_types/:aaguid/',
    describeRoute({
      operationId: 'stages_authenticator_webauthn_device_types_retrieve',
      description: 'WebAuthnDeviceType Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebAuthnDeviceTypeSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ aaguid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/captcha/',
    describeRoute({
      operationId: 'stages_captcha_list',
      description: 'CaptchaStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedCaptchaStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        public_key: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/captcha/',
    describeRoute({
      operationId: 'stages_captcha_create',
      description: 'CaptchaStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CaptchaStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', CaptchaStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/captcha/:stage_uuid/',
    describeRoute({
      operationId: 'stages_captcha_retrieve',
      description: 'CaptchaStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CaptchaStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/captcha/:stage_uuid/',
    describeRoute({
      operationId: 'stages_captcha_update',
      description: 'CaptchaStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CaptchaStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', CaptchaStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/captcha/:stage_uuid/',
    describeRoute({
      operationId: 'stages_captcha_destroy',
      description: 'CaptchaStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/captcha/:stage_uuid/',
    describeRoute({
      operationId: 'stages_captcha_partial_update',
      description: 'CaptchaStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CaptchaStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedCaptchaStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/captcha/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_captcha_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/consent/',
    describeRoute({
      operationId: 'stages_consent_list',
      description: 'ConsentStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedConsentStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        consent_expire_in: z.string().exactOptional(),
        mode: ConsentModeEnumSchema.exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/consent/',
    describeRoute({
      operationId: 'stages_consent_create',
      description: 'ConsentStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ConsentStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', ConsentStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/consent/:stage_uuid/',
    describeRoute({
      operationId: 'stages_consent_retrieve',
      description: 'ConsentStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsentStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/consent/:stage_uuid/',
    describeRoute({
      operationId: 'stages_consent_update',
      description: 'ConsentStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsentStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', ConsentStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/consent/:stage_uuid/',
    describeRoute({
      operationId: 'stages_consent_destroy',
      description: 'ConsentStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/consent/:stage_uuid/',
    describeRoute({
      operationId: 'stages_consent_partial_update',
      description: 'ConsentStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsentStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedConsentStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/consent/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_consent_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/deny/',
    describeRoute({
      operationId: 'stages_deny_list',
      description: 'DenyStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedDenyStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        deny_message: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/deny/',
    describeRoute({
      operationId: 'stages_deny_create',
      description: 'DenyStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DenyStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', DenyStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/deny/:stage_uuid/',
    describeRoute({
      operationId: 'stages_deny_retrieve',
      description: 'DenyStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DenyStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/deny/:stage_uuid/',
    describeRoute({
      operationId: 'stages_deny_update',
      description: 'DenyStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DenyStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', DenyStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/deny/:stage_uuid/',
    describeRoute({
      operationId: 'stages_deny_destroy',
      description: 'DenyStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/deny/:stage_uuid/',
    describeRoute({
      operationId: 'stages_deny_partial_update',
      description: 'DenyStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DenyStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedDenyStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/deny/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_deny_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/dummy/',
    describeRoute({
      operationId: 'stages_dummy_list',
      description: 'DummyStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedDummyStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        throw_error: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/dummy/',
    describeRoute({
      operationId: 'stages_dummy_create',
      description: 'DummyStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DummyStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', DummyStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/dummy/:stage_uuid/',
    describeRoute({
      operationId: 'stages_dummy_retrieve',
      description: 'DummyStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DummyStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/dummy/:stage_uuid/',
    describeRoute({
      operationId: 'stages_dummy_update',
      description: 'DummyStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DummyStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', DummyStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/dummy/:stage_uuid/',
    describeRoute({
      operationId: 'stages_dummy_destroy',
      description: 'DummyStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/dummy/:stage_uuid/',
    describeRoute({
      operationId: 'stages_dummy_partial_update',
      description: 'DummyStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DummyStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedDummyStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/dummy/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_dummy_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/email/',
    describeRoute({
      operationId: 'stages_email_list',
      description: 'EmailStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedEmailStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        activate_user_on_success: z.stringbool().exactOptional(),
        from_address: z.string().exactOptional(),
        host: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        template: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token_expiry: z.string().exactOptional(),
        use_global_settings: z.stringbool().exactOptional(),
        use_ssl: z.stringbool().exactOptional(),
        use_tls: z.stringbool().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/email/',
    describeRoute({
      operationId: 'stages_email_create',
      description: 'EmailStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(EmailStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', EmailStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/email/:stage_uuid/',
    describeRoute({
      operationId: 'stages_email_retrieve',
      description: 'EmailStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmailStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/email/:stage_uuid/',
    describeRoute({
      operationId: 'stages_email_update',
      description: 'EmailStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmailStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', EmailStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/email/:stage_uuid/',
    describeRoute({
      operationId: 'stages_email_destroy',
      description: 'EmailStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/email/:stage_uuid/',
    describeRoute({
      operationId: 'stages_email_partial_update',
      description: 'EmailStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmailStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedEmailStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/email/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_email_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/email/templates/',
    describeRoute({
      operationId: 'stages_email_templates_list',
      description: 'Get all available templates, including custom templates',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TypeCreateSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/endpoints/',
    describeRoute({
      operationId: 'stages_endpoints_list',
      description: 'EndpointStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedEndpointStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/endpoints/',
    describeRoute({
      operationId: 'stages_endpoints_create',
      description: 'EndpointStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(EndpointStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', EndpointStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/endpoints/:stage_uuid/',
    describeRoute({
      operationId: 'stages_endpoints_retrieve',
      description: 'EndpointStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/endpoints/:stage_uuid/',
    describeRoute({
      operationId: 'stages_endpoints_update',
      description: 'EndpointStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', EndpointStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/endpoints/:stage_uuid/',
    describeRoute({
      operationId: 'stages_endpoints_destroy',
      description: 'EndpointStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/endpoints/:stage_uuid/',
    describeRoute({
      operationId: 'stages_endpoints_partial_update',
      description: 'EndpointStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedEndpointStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/endpoints/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_endpoints_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/identification/',
    describeRoute({
      operationId: 'stages_identification_list',
      description: 'IdentificationStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedIdentificationStageListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        captcha_stage: z.uuid().exactOptional(),
        case_insensitive_matching: z.stringbool().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        password_stage: z.uuid().exactOptional(),
        passwordless_flow: z.uuid().exactOptional(),
        recovery_flow: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        show_matched_user: z.stringbool().exactOptional(),
        show_source_labels: z.stringbool().exactOptional(),
        webauthn_stage: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/identification/',
    describeRoute({
      operationId: 'stages_identification_create',
      description: 'IdentificationStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(IdentificationStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', IdentificationStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/identification/:stage_uuid/',
    describeRoute({
      operationId: 'stages_identification_retrieve',
      description: 'IdentificationStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IdentificationStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/identification/:stage_uuid/',
    describeRoute({
      operationId: 'stages_identification_update',
      description: 'IdentificationStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IdentificationStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', IdentificationStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/identification/:stage_uuid/',
    describeRoute({
      operationId: 'stages_identification_destroy',
      description: 'IdentificationStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/identification/:stage_uuid/',
    describeRoute({
      operationId: 'stages_identification_partial_update',
      description: 'IdentificationStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IdentificationStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedIdentificationStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/identification/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_identification_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/invitations/',
    describeRoute({
      operationId: 'stages_invitation_invitations_list',
      description: 'Invitation Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedInvitationListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        created_by__username: z.string().exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
        flow__slug: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/invitation/invitations/',
    describeRoute({
      operationId: 'stages_invitation_invitations_create',
      description: 'Invitation Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InvitationSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', InvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/invitations/:invite_uuid/',
    describeRoute({
      operationId: 'stages_invitation_invitations_retrieve',
      description: 'Invitation Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InvitationSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ invite_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/invitation/invitations/:invite_uuid/',
    describeRoute({
      operationId: 'stages_invitation_invitations_update',
      description: 'Invitation Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InvitationSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ invite_uuid: z.uuid() })),
    validator('json', InvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/invitation/invitations/:invite_uuid/',
    describeRoute({
      operationId: 'stages_invitation_invitations_destroy',
      description: 'Invitation Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ invite_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/invitation/invitations/:invite_uuid/',
    describeRoute({
      operationId: 'stages_invitation_invitations_partial_update',
      description: 'Invitation Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InvitationSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ invite_uuid: z.uuid() })),
    validator('json', PatchedInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/invitation/invitations/:invite_uuid/send_email/',
    describeRoute({
      operationId: 'stages_invitation_invitations_send_email_create',
      description: 'Send invitation link via email to one or more addresses',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ invite_uuid: z.uuid() })),
    validator('json', InvitationSendEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/invitations/:invite_uuid/used_by/',
    describeRoute({
      operationId: 'stages_invitation_invitations_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ invite_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/stages/',
    describeRoute({
      operationId: 'stages_invitation_stages_list',
      description: 'InvitationStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedInvitationStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        continue_flow_without_invitation: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        no_flows: z.stringbool().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/invitation/stages/',
    describeRoute({
      operationId: 'stages_invitation_stages_create',
      description: 'InvitationStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InvitationStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', InvitationStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/stages/:stage_uuid/',
    describeRoute({
      operationId: 'stages_invitation_stages_retrieve',
      description: 'InvitationStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InvitationStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/invitation/stages/:stage_uuid/',
    describeRoute({
      operationId: 'stages_invitation_stages_update',
      description: 'InvitationStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InvitationStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', InvitationStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/invitation/stages/:stage_uuid/',
    describeRoute({
      operationId: 'stages_invitation_stages_destroy',
      description: 'InvitationStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/invitation/stages/:stage_uuid/',
    describeRoute({
      operationId: 'stages_invitation_stages_partial_update',
      description: 'InvitationStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InvitationStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedInvitationStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/stages/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_invitation_stages_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/mtls/',
    describeRoute({
      operationId: 'stages_mtls_list',
      description: 'MutualTLSStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedMutualTLSStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        cert_attribute: CertAttributeEnumSchema.exactOptional(),
        certificate_authorities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        mode: StageModeEnumSchema.exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        user_attribute: UserAttributeEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/mtls/',
    describeRoute({
      operationId: 'stages_mtls_create',
      description: 'MutualTLSStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MutualTLSStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', MutualTLSStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/mtls/:stage_uuid/',
    describeRoute({
      operationId: 'stages_mtls_retrieve',
      description: 'MutualTLSStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MutualTLSStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/mtls/:stage_uuid/',
    describeRoute({
      operationId: 'stages_mtls_update',
      description: 'MutualTLSStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MutualTLSStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', MutualTLSStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/mtls/:stage_uuid/',
    describeRoute({
      operationId: 'stages_mtls_destroy',
      description: 'MutualTLSStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/mtls/:stage_uuid/',
    describeRoute({
      operationId: 'stages_mtls_partial_update',
      description: 'MutualTLSStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MutualTLSStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedMutualTLSStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/mtls/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_mtls_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/password/',
    describeRoute({
      operationId: 'stages_password_list',
      description: 'PasswordStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedPasswordStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        allow_show_password: z.stringbool().exactOptional(),
        configure_flow: z.uuid().exactOptional(),
        failed_attempts_before_cancel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        failed_attempts_before_lockout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/password/',
    describeRoute({
      operationId: 'stages_password_create',
      description: 'PasswordStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PasswordStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', PasswordStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/password/:stage_uuid/',
    describeRoute({
      operationId: 'stages_password_retrieve',
      description: 'PasswordStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PasswordStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/password/:stage_uuid/',
    describeRoute({
      operationId: 'stages_password_update',
      description: 'PasswordStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PasswordStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PasswordStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/password/:stage_uuid/',
    describeRoute({
      operationId: 'stages_password_destroy',
      description: 'PasswordStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/password/:stage_uuid/',
    describeRoute({
      operationId: 'stages_password_partial_update',
      description: 'PasswordStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PasswordStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedPasswordStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/password/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_password_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/prompts/',
    describeRoute({
      operationId: 'stages_prompt_prompts_list',
      description: 'Prompt Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedPromptListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        field_key: z.string().exactOptional(),
        label: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        placeholder: z.string().exactOptional(),
        search: z.string().exactOptional(),
        type: PromptTypeEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/prompt/prompts/',
    describeRoute({
      operationId: 'stages_prompt_prompts_create',
      description: 'Prompt Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PromptSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', PromptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/prompts/:prompt_uuid/',
    describeRoute({
      operationId: 'stages_prompt_prompts_retrieve',
      description: 'Prompt Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PromptSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ prompt_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/prompt/prompts/:prompt_uuid/',
    describeRoute({
      operationId: 'stages_prompt_prompts_update',
      description: 'Prompt Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PromptSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ prompt_uuid: z.uuid() })),
    validator('json', PromptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/prompt/prompts/:prompt_uuid/',
    describeRoute({
      operationId: 'stages_prompt_prompts_destroy',
      description: 'Prompt Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ prompt_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/prompt/prompts/:prompt_uuid/',
    describeRoute({
      operationId: 'stages_prompt_prompts_partial_update',
      description: 'Prompt Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PromptSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ prompt_uuid: z.uuid() })),
    validator('json', PatchedPromptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/prompts/:prompt_uuid/used_by/',
    describeRoute({
      operationId: 'stages_prompt_prompts_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ prompt_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/prompt/prompts/preview/',
    describeRoute({
      operationId: 'stages_prompt_prompts_preview_create',
      description: 'Preview a prompt as a challenge, just like a flow would receive',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PromptChallengeSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', PromptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/stages/',
    describeRoute({
      operationId: 'stages_prompt_stages_list',
      description: 'PromptStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedPromptStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        validation_policies: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/prompt/stages/',
    describeRoute({
      operationId: 'stages_prompt_stages_create',
      description: 'PromptStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PromptStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', PromptStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/stages/:stage_uuid/',
    describeRoute({
      operationId: 'stages_prompt_stages_retrieve',
      description: 'PromptStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PromptStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/prompt/stages/:stage_uuid/',
    describeRoute({
      operationId: 'stages_prompt_stages_update',
      description: 'PromptStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PromptStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PromptStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/prompt/stages/:stage_uuid/',
    describeRoute({
      operationId: 'stages_prompt_stages_destroy',
      description: 'PromptStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/prompt/stages/:stage_uuid/',
    describeRoute({
      operationId: 'stages_prompt_stages_partial_update',
      description: 'PromptStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PromptStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedPromptStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/stages/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_prompt_stages_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/redirect/',
    describeRoute({
      operationId: 'stages_redirect_list',
      description: 'RedirectStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedRedirectStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/redirect/',
    describeRoute({
      operationId: 'stages_redirect_create',
      description: 'RedirectStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RedirectStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', RedirectStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/redirect/:stage_uuid/',
    describeRoute({
      operationId: 'stages_redirect_retrieve',
      description: 'RedirectStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RedirectStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/redirect/:stage_uuid/',
    describeRoute({
      operationId: 'stages_redirect_update',
      description: 'RedirectStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RedirectStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', RedirectStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/redirect/:stage_uuid/',
    describeRoute({
      operationId: 'stages_redirect_destroy',
      description: 'RedirectStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/redirect/:stage_uuid/',
    describeRoute({
      operationId: 'stages_redirect_partial_update',
      description: 'RedirectStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RedirectStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedRedirectStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/redirect/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_redirect_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/source/',
    describeRoute({
      operationId: 'stages_source_list',
      description: 'SourceStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedSourceStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resume_timeout: z.string().exactOptional(),
        search: z.string().exactOptional(),
        source: z.uuid().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/source/',
    describeRoute({
      operationId: 'stages_source_create',
      description: 'SourceStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SourceStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', SourceStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/source/:stage_uuid/',
    describeRoute({
      operationId: 'stages_source_retrieve',
      description: 'SourceStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/source/:stage_uuid/',
    describeRoute({
      operationId: 'stages_source_update',
      description: 'SourceStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', SourceStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/source/:stage_uuid/',
    describeRoute({
      operationId: 'stages_source_destroy',
      description: 'SourceStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/source/:stage_uuid/',
    describeRoute({
      operationId: 'stages_source_partial_update',
      description: 'SourceStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedSourceStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/source/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_source_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_delete/',
    describeRoute({
      operationId: 'stages_user_delete_list',
      description: 'UserDeleteStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedUserDeleteStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/user_delete/',
    describeRoute({
      operationId: 'stages_user_delete_create',
      description: 'UserDeleteStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserDeleteStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserDeleteStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_delete/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_delete_retrieve',
      description: 'UserDeleteStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserDeleteStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/user_delete/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_delete_update',
      description: 'UserDeleteStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserDeleteStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', UserDeleteStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/user_delete/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_delete_destroy',
      description: 'UserDeleteStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/user_delete/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_delete_partial_update',
      description: 'UserDeleteStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserDeleteStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedUserDeleteStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_delete/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_user_delete_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_login/',
    describeRoute({
      operationId: 'stages_user_login_list',
      description: 'UserLoginStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedUserLoginStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        geoip_binding: GeoipBindingEnumSchema.meta({
          description: 'Bind sessions created by this stage to the configured GeoIP location\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        network_binding: NetworkBindingEnumSchema.meta({
          description: 'Bind sessions created by this stage to the configured network\n\n',
        }).exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        remember_device: z.string().exactOptional(),
        remember_me_offset: z.string().exactOptional(),
        search: z.string().exactOptional(),
        session_duration: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        terminate_other_sessions: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/user_login/',
    describeRoute({
      operationId: 'stages_user_login_create',
      description: 'UserLoginStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserLoginStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserLoginStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_login/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_login_retrieve',
      description: 'UserLoginStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserLoginStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/user_login/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_login_update',
      description: 'UserLoginStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserLoginStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', UserLoginStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/user_login/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_login_destroy',
      description: 'UserLoginStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/user_login/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_login_partial_update',
      description: 'UserLoginStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserLoginStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedUserLoginStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_login/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_user_login_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_logout/',
    describeRoute({
      operationId: 'stages_user_logout_list',
      description: 'UserLogoutStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedUserLogoutStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/user_logout/',
    describeRoute({
      operationId: 'stages_user_logout_create',
      description: 'UserLogoutStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserLogoutStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserLogoutStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_logout/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_logout_retrieve',
      description: 'UserLogoutStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserLogoutStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/user_logout/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_logout_update',
      description: 'UserLogoutStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserLogoutStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', UserLogoutStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/user_logout/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_logout_destroy',
      description: 'UserLogoutStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/user_logout/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_logout_partial_update',
      description: 'UserLogoutStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserLogoutStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedUserLogoutStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_logout/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_user_logout_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_write/',
    describeRoute({
      operationId: 'stages_user_write_list',
      description: 'UserWriteStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedUserWriteStageListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        create_users_as_inactive: z.stringbool().exactOptional(),
        create_users_group: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        user_creation_mode: UserCreationModeEnumSchema.exactOptional(),
        user_path_template: z.string().exactOptional(),
        user_type: UserTypeEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/user_write/',
    describeRoute({
      operationId: 'stages_user_write_create',
      description: 'UserWriteStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserWriteStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserWriteStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_write/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_write_retrieve',
      description: 'UserWriteStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserWriteStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/user_write/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_write_update',
      description: 'UserWriteStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserWriteStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', UserWriteStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/user_write/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_write_destroy',
      description: 'UserWriteStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/user_write/:stage_uuid/',
    describeRoute({
      operationId: 'stages_user_write_partial_update',
      description: 'UserWriteStage Viewset',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserWriteStageSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    validator('json', PatchedUserWriteStageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_write/:stage_uuid/used_by/',
    describeRoute({
      operationId: 'stages_user_write_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['stages'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ stage_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
