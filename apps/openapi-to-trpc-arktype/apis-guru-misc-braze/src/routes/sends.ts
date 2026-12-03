import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sendsRouter = t.router({
  getSendsDataSeries: t.procedure
    .input(
      type({
        'campaign_id?': 'string',
        'send_id?': 'string',
        'length?': 'string',
        'ending_at?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
