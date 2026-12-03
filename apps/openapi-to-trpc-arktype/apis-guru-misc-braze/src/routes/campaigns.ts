import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const campaignsRouter = t.router({
  getCampaignsDataSeries: t.procedure
    .input(type({ 'campaign_id?': 'string', 'length?': 'string', 'ending_at?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsDetails: t.procedure.input(type({ 'campaign_id?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCampaignsList: t.procedure
    .input(
      type({
        'page?': 'string',
        'include_archived?': 'string',
        'sort_direction?': 'string',
        'last_edit.time[gt]?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
