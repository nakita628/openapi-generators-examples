import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AftermarketListingActionSchema, AftermarketListingExpiryCreateSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  deleteV1AftermarketListings: t.procedure
    .input(type({ domains: 'string[]' }))
    .output(AftermarketListingActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AftermarketListingsExpiry: t.procedure
    .input(type(AftermarketListingExpiryCreateSchema).array())
    .output(AftermarketListingActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
