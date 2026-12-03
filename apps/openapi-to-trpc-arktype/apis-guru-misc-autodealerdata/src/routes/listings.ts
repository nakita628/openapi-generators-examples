import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListingRespSchema } from '../components'

const t = initTRPC.create()

export const listingsRouter = t.router({
  getListings: t.procedure
    .input(
      type({
        jwt: 'string',
        dealerID: 'number.integer',
        'page?': 'number.integer',
        'newCars?': 'boolean',
      }),
    )
    .output(ListingRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
