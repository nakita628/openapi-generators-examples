import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetWorkflowExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const GetWorkflowExecutionWorkflowExecutionIdRouter = t.router({
  getGetWorkflowExecutionWorkflowExecutionId: t.procedure
    .input(
      type({
        workflowExecutionId: type('string').and(
          /^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      }),
    )
    .output(GetWorkflowExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
