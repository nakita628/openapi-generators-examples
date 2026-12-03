import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PagedComplianceViolationCollectionSchema } from '../components'

const t = initTRPC.create()

export const listingViolationRouter = t.router({
  getListingViolation: t.procedure
    .input(
      type({
        'compliance_type?': 'string',
        'offset?': 'string',
        'listing_id?': 'string',
        'limit?': 'string',
        'filter?': 'string',
      }),
    )
    .output(PagedComplianceViolationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
