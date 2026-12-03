import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetCharityCampaignDonationsResponseSchema,
  GetCharityCampaignResponseSchema,
} from '../components'

const t = initTRPC.create()

export const charityRouter = t.router({
  getCharityCampaigns: t.procedure
    .input(type({ broadcaster_id: 'string' }))
    .output(GetCharityCampaignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharityDonations: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(GetCharityCampaignDonationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
