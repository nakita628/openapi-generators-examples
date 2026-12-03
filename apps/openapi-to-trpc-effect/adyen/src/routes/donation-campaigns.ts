import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DonationCampaignsRequestSchema, DonationCampaignsResponseSchema } from '../components'

const t = initTRPC.create()

export const donationCampaignsRouter = t.router({
  postDonationCampaigns: t.procedure
    .input(Schema.toStandardSchemaV1(DonationCampaignsRequestSchema))
    .output(Schema.toStandardSchemaV1(DonationCampaignsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
