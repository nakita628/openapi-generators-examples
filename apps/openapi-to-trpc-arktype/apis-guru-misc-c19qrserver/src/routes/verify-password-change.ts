import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const verifyPasswordChangeRouter = t.router({
  postVerifyPasswordChange: t.procedure
    .input(
      type({
        'guid?': type('string').describe('The password reset code'),
        'password?': type('string').describe('The new password'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
