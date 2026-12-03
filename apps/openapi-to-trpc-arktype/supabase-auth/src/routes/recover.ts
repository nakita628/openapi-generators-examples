import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const recoverRouter = t.router({
  postRecover: t.procedure
    .input(
      type({
        email: 'string.email',
        'code_challenge?': 'string',
        'code_challenge_method?': "'plain' | 's256'",
        'gotrue_meta_security?': GoTrueSecuritySchema,
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
