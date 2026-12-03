import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListingRespSchema } from '../components'

const t = initTRPC.create()

export const listingsByZipCodeRouter = t.router({
  getListingsByZipCode: t.procedure
    .input(
      type({
        jwt: 'string',
        zipCode: 'number.integer',
        'page?': 'number.integer',
        'newCars?': 'boolean',
        'modelName?': 'string',
      }),
    )
    .output(ListingRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
