import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HostedPageSchema, OfferFulfillmentSchema } from '../components'

const t = initTRPC.create()

export const offerFulfillmentsRouter = t.router({
  postOfferFulfillments: t.procedure
    .output(
      type({
        offer_fulfillment: OfferFulfillmentSchema.describe(
          'Represents the fulfillment created for the offer.\n',
        ),
        'hosted_page?': HostedPageSchema.describe(
          "Represents the hosted page created for the offer. This is returned only if the selected offer option's `processing_type`\nis checkout.\n",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferFulfillmentsOfferFulfillmentId: t.procedure
    .input(type({ 'offer-fulfillment-id': 'string' }))
    .output(
      type({
        offer_fulfillment: OfferFulfillmentSchema.describe(
          'Represents the fulfillment created for the offer.\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferFulfillmentsOfferFulfillmentId: t.procedure
    .input(type({ 'offer-fulfillment-id': 'string' }))
    .output(
      type({
        offer_fulfillment: OfferFulfillmentSchema.describe(
          'Represents the fulfillment created for the offer.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
