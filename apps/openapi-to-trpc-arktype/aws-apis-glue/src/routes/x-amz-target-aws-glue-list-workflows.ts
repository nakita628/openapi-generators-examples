import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListWorkflowsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListWorkflowsRouter = t.router({
  postXAmzTargetAWSGlueListWorkflows: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListWorkflowsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
