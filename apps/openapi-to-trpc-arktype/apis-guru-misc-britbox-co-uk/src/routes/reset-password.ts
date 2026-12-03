import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const resetPasswordRouter = t.router({
  postResetPassword: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        password: type('string').describe('The new password for the account.'),
        resetToken: type('string').describe('The ITV reset token.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
