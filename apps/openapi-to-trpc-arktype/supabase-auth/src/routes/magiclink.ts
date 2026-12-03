import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const magiclinkRouter = t.router({
  postMagiclink: t.procedure
    .input(
      type({
        email: 'string.email',
        'data?': type({}),
        'gotrue_meta_security?': GoTrueSecuritySchema,
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
