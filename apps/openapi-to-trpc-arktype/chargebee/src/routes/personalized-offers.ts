import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BrandSchema, PersonalizedOfferSchema } from '../components'

const t = initTRPC.create()

export const personalizedOffersRouter = t.router({
  postPersonalizedOffers: t.procedure
    .output(
      type({
        personalized_offers: type(
          PersonalizedOfferSchema.describe('Resource object representing personalized_offer'),
        )
          .array()
          .describe(
            'List of best offers to be shown to the customer. Currently this will always return one personalized offer. This will be empty if no best offers are found.\n',
          ),
        'brand?': BrandSchema.describe('Resource object representing brand\n'),
        expires_at: type('number.integer').describe(
          'The timestamp until which the offer remains active. After this time, you must retrieve the offer again via the List Personalised Offers API to get the latest.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
