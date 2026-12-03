import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const requestPasswordResetRouter = t.router({
  postRequestPasswordReset: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        email: type('string').describe(
          'The email address of the primary account profile to reset the password for.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
