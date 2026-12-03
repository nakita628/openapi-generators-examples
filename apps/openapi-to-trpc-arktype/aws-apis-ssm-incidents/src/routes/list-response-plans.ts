import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListResponsePlansOutputSchema } from '../components'

const t = initTRPC.create()

export const listResponsePlansRouter = t.router({
  postListResponsePlans: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListResponsePlansOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
