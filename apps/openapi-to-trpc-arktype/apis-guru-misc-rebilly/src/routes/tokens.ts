import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CompositeTokenSchema } from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokens: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(CompositeTokenSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokens: t.procedure
    .input(CompositeTokenSchema)
    .output(CompositeTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensToken: t.procedure
    .input(type({ token: 'string' }))
    .output(CompositeTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
