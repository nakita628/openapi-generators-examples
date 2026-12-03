import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const verifyEmailRouter = t.router({
  putVerifyEmail: t.procedure
    .input(
      type({
        'include?': 'string[]',
        user_token: type('string').describe('User verification token'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerifyEmail: t.procedure
    .input(type({ login: 'string', 'include?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
