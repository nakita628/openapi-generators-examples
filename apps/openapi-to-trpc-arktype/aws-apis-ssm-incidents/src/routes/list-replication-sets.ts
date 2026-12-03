import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListReplicationSetsOutputSchema } from '../components'

const t = initTRPC.create()

export const listReplicationSetsRouter = t.router({
  postListReplicationSets: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListReplicationSetsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
