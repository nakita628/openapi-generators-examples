import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListContainersOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901ListContainersRouter = t.router({
  postXAmzTargetMediaStore20170901ListContainers: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListContainersOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
