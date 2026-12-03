import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListingRespSchema } from '../components'

const t = initTRPC.create()

export const listingsByRegionRouter = t.router({
  getListingsByRegion: t.procedure
    .input(
      type({
        jwt: 'string',
        regionName: 'string',
        modelName: 'string',
        'daysBack?': 'number.integer',
        'page?': 'number.integer',
        'newCars?': 'boolean',
      }),
    )
    .output(ListingRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
