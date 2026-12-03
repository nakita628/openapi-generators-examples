import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LoginSchema, PasswordResetResponseSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogin: t.procedure.input(LoginSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthLoginTotpSetup: t.procedure
    .input(type({ email: 'string', password: 'string' }))
    .output(type({ secret: 'string', otpauth_url: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLoginTotpEnable: t.procedure
    .input(type({ email: 'string', password: 'string', code: 'string' }))
    .output(type({ recovery_codes: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthIsSmtpConfigured: t.procedure.output(type('boolean')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthIsPasswordLoginDisabled: t.procedure.output(type('boolean')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthRequestPasswordReset: t.procedure
    .input(type({ email: 'string.email' }))
    .output(PasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthLoginLinkToken: t.procedure.input(type({ token: 'string', 'rd?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthResetPassword: t.procedure
    .input(type({ token: 'string', new_password: 'string' }))
    .output(PasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
