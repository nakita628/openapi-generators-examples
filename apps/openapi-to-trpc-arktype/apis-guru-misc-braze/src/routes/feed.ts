import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const feedRouter = t.router({
  getFeedDataSeries: t.procedure
    .input(
      type({
        'card_id?': 'string',
        'length?': 'string',
        'unit?': 'string',
        'ending_at?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedDetails: t.procedure.input(type({ 'card_id?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFeedList: t.procedure
    .input(type({ 'page?': 'string', 'include_archived?': 'string', 'sort_direction?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
