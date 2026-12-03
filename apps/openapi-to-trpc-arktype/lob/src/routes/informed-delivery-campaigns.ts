import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListSchema, ResponseSchema, UspsCampaignIdSchema } from '../components'

const t = initTRPC.create()

export const informedDeliveryCampaignsRouter = t.router({
  getInformedDeliveryCampaigns: t.procedure
    .output(
      type(ListSchema).and(
        type({
          'data?': type(ResponseSchema).array().describe('list of Informed Delivery campaigns'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInformedDeliveryCampaigns: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInformedDeliveryCampaignsUspsCampaignId: t.procedure
    .input(type({ usps_campaign_id: UspsCampaignIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInformedDeliveryCampaignsUspsCampaignId: t.procedure
    .input(type({ usps_campaign_id: UspsCampaignIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
