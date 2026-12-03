import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PagedListingRecommendationCollectionSchema } from '../components'

const t = initTRPC.create()

export const findRouter = t.router({
  postFind: t.procedure
    .input(
      type({
        'filter?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'listingIds?': type('string[]').describe(
          'A comma-separated list of listing IDs for which you want Promoted Listings ad configuration information. Currently, this method accepts only listingId values from the Trading API. Max: 500 listing IDs',
        ),
      }),
    )
    .output(PagedListingRecommendationCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
