import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateFedcmFlowResponseSchema,
  FlowErrorSchema,
  LoginFlowSchema,
  LogoutFlowSchema,
  PerformNativeLogoutBodySchema,
  RecoveryFlowSchema,
  RegistrationFlowSchema,
  SettingsFlowSchema,
  SuccessfulNativeLoginSchema,
  SuccessfulNativeRegistrationSchema,
  UpdateFedcmFlowBodySchema,
  UpdateLoginFlowBodySchema,
  UpdateRecoveryFlowBodySchema,
  UpdateRegistrationFlowBodySchema,
  UpdateSettingsFlowBodySchema,
  UpdateVerificationFlowBodySchema,
  VerificationFlowSchema,
} from '../components'

const t = initTRPC.create()

export const selfServiceRouter = t.router({
  getSelfServiceErrors: t.procedure
    .input(type({ id: 'string' }))
    .output(FlowErrorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceFedCmParameters: t.procedure.output(CreateFedcmFlowResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfServiceFedCmToken: t.procedure
    .input(UpdateFedcmFlowBodySchema)
    .output(SuccessfulNativeLoginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceLogin: t.procedure
    .input(type({ flow: 'string', body: UpdateLoginFlowBodySchema }))
    .output(SuccessfulNativeLoginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLoginApi: t.procedure
    .input(
      type({
        'refresh?': 'boolean',
        'aal?': 'string',
        'return_session_token_exchange_code?': 'boolean',
        'return_to?': 'string',
        'organization?': 'string',
        'via?': 'string',
        'identity_schema?': 'string',
      }),
    )
    .output(LoginFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLoginBrowser: t.procedure
    .input(
      type({
        'refresh?': 'boolean',
        'aal?': 'string',
        'return_to?': 'string',
        'login_challenge?': 'string',
        'organization?': 'string',
        'via?': 'string',
        'identity_schema?': 'string',
      }),
    )
    .output(LoginFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLoginFlows: t.procedure
    .input(type({ id: 'string' }))
    .output(LoginFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfServiceLoginTest: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfServiceLogout: t.procedure
    .input(type({ 'token?': 'string', 'return_to?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfServiceLogoutApi: t.procedure.input(PerformNativeLogoutBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfServiceLogoutBrowser: t.procedure
    .input(type({ 'return_to?': 'string' }))
    .output(LogoutFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceRecovery: t.procedure
    .input(type({ flow: 'string', 'token?': 'string', body: UpdateRecoveryFlowBodySchema }))
    .output(RecoveryFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRecoveryApi: t.procedure.output(RecoveryFlowSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfServiceRecoveryBrowser: t.procedure
    .input(type({ 'return_to?': 'string', 'skip_settings?': 'string' }))
    .output(RecoveryFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRecoveryFlows: t.procedure
    .input(type({ id: 'string' }))
    .output(RecoveryFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceRegistration: t.procedure
    .input(type({ flow: 'string', body: UpdateRegistrationFlowBodySchema }))
    .output(SuccessfulNativeRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRegistrationApi: t.procedure
    .input(
      type({
        'return_session_token_exchange_code?': 'boolean',
        'return_to?': 'string',
        'organization?': 'string',
        'identity_schema?': 'string',
      }),
    )
    .output(RegistrationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRegistrationBrowser: t.procedure
    .input(
      type({
        'return_to?': 'string',
        'login_challenge?': 'string',
        'after_verification_return_to?': 'string',
        'organization?': 'string',
        'identity_schema?': 'string',
      }),
    )
    .output(RegistrationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRegistrationFlows: t.procedure
    .input(type({ id: 'string' }))
    .output(RegistrationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceSettings: t.procedure
    .input(type({ flow: 'string', body: UpdateSettingsFlowBodySchema }))
    .output(SettingsFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceSettingsApi: t.procedure
    .input(type({ 'organization?': 'string' }))
    .output(SettingsFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceSettingsBrowser: t.procedure
    .input(type({ 'return_to?': 'string', 'organization?': 'string' }))
    .output(SettingsFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceSettingsFlows: t.procedure
    .input(type({ id: 'string' }))
    .output(SettingsFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceVerification: t.procedure
    .input(type({ flow: 'string', 'token?': 'string', body: UpdateVerificationFlowBodySchema }))
    .output(VerificationFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceVerificationApi: t.procedure
    .input(type({ 'return_to?': 'string' }))
    .output(VerificationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceVerificationBrowser: t.procedure
    .input(type({ 'return_to?': 'string' }))
    .output(VerificationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceVerificationFlows: t.procedure
    .input(type({ id: 'string' }))
    .output(VerificationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
