import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PagedEligibleItemCollectionSchema } from '../components'

const t = initTRPC.create()

export const findEligibleItemsRouter = t.router({
  getFindEligibleItems: t.procedure
    .input(type({ 'limit?': 'string', 'offset?': 'string' }))
    .output(PagedEligibleItemCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
