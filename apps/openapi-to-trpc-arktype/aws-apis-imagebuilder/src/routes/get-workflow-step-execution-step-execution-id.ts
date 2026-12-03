import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetWorkflowStepExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const GetWorkflowStepExecutionStepExecutionIdRouter = t.router({
  getGetWorkflowStepExecutionStepExecutionId: t.procedure
    .input(
      type({
        stepExecutionId: type('string').and(
          /^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      }),
    )
    .output(GetWorkflowStepExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
