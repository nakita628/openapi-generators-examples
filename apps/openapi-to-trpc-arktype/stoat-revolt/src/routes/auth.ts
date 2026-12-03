import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountInfoSchema,
  DataAccountDeletionSchema,
  DataChangeEmailSchema,
  DataChangePasswordSchema,
  DataCreateAccountSchema,
  DataLoginSchema,
  DataPasswordResetSchema,
  DataResendVerificationSchema,
  DataSendPasswordResetSchema,
  MFAMethodSchema,
  MFAResponseSchema,
  MFATicketSchema,
  MultiFactorStatusSchema,
  ResponseLoginSchema,
  ResponseTotpSecretSchema,
  ResponseVerifySchema,
  SessionInfoSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthAccountCreate: t.procedure.input(DataCreateAccountSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthAccountReverify: t.procedure.input(DataResendVerificationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAuthAccountDelete: t.procedure.input(DataAccountDeletionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthAccountDelete: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthAccount: t.procedure.output(AccountInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthAccountDisable: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthAccountChangePassword: t.procedure.input(DataChangePasswordSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthAccountChangeEmail: t.procedure.input(DataChangeEmailSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthAccountVerifyCode: t.procedure
    .input(type({ code: 'string' }))
    .output(ResponseVerifySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthAccountResetPassword: t.procedure.input(DataSendPasswordResetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthAccountResetPassword: t.procedure.input(DataPasswordResetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthSessionLogin: t.procedure
    .input(DataLoginSchema)
    .output(ResponseLoginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthSessionLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthSessionAll: t.procedure.output(type(SessionInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAuthSessionAll: t.procedure
    .input(type({ 'revoke_self?': 'boolean | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthSessionId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthSessionId: t.procedure
    .input(type({ id: 'string', friendly_name: type('string').describe('Session friendly name') }))
    .output(SessionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthMfaTicket: t.procedure
    .input(MFAResponseSchema)
    .output(MFATicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthMfa: t.procedure.output(MultiFactorStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthMfaRecovery: t.procedure.output(type('string[]')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthMfaRecovery: t.procedure.output(type('string[]')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthMfaMethods: t.procedure.output(type(MFAMethodSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAuthMfaTotp: t.procedure.input(MFAResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthMfaTotp: t.procedure.output(ResponseTotpSecretSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAuthMfaTotp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
