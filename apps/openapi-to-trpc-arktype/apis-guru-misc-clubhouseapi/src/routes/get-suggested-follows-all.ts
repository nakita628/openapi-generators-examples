import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getSuggestedFollowsAllRouter = t.router({
  getGetSuggestedFollowsAll: t.procedure
    .input(
      type({
        'in_onboarding?': 'boolean',
        'page_size?': 'number.integer',
        'page?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
