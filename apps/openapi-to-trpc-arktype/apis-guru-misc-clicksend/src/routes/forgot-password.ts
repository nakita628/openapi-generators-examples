import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const forgotPasswordRouter = t.router({
  putForgotPassword: t.procedure
    .input(type({ username: type('string').describe('Your username.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putForgotPasswordVerify: t.procedure
    .input(
      type({
        activation_token: type('string').describe('Your email activation token.'),
        password: type('string').describe('Your new password.'),
        subaccount_id: type('number').describe('Your subaccount id.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
