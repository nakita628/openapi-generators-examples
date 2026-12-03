import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAgentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceListAgentsRouter = t.router({
  postXAmzTargetFmrsServiceListAgents: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListAgentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
