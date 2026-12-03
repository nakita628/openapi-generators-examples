import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const changePasswordRouter = t.router({
  postChangePassword: t.procedure
    .input(
      type({
        'old_password?': type('string').describe('The old (current) password'),
        'password?': type('string').describe('The new password'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
