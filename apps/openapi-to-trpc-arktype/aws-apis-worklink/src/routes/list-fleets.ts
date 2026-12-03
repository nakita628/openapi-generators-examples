import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListFleetsResponseSchema } from '../components'

const t = initTRPC.create()

export const listFleetsRouter = t.router({
  postListFleets: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListFleetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
