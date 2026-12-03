import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DonationPaymentRequestSchema, DonationPaymentResponseSchema } from '../components'

const t = initTRPC.create()

export const donationsRouter = t.router({
  postDonations: t.procedure
    .input(Schema.toStandardSchemaV1(DonationPaymentRequestSchema))
    .output(Schema.toStandardSchemaV1(DonationPaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
