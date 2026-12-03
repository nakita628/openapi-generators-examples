import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListExecutionsResponseSchema, WorkflowIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListExecutionsRouter = t.router({
  postXAmzTargetTransferServiceListExecutions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        WorkflowId: type(WorkflowIdSchema).and(
          type('unknown').describe('A unique identifier for the workflow.'),
        ),
      }),
    )
    .output(ListExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
