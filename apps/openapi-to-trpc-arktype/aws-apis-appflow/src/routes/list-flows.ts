import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListFlowsResponseSchema } from '../components'

const t = initTRPC.create()

export const listFlowsRouter = t.router({
  postListFlows: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListFlowsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
