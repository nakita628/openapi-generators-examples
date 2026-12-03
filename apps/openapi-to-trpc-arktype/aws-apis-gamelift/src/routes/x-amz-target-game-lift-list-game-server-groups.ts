import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListGameServerGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListGameServerGroupsRouter = t.router({
  postXAmzTargetGameLiftListGameServerGroups: t.procedure
    .input(type({ 'Limit?': 'string', 'NextToken?': 'string' }))
    .output(ListGameServerGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
