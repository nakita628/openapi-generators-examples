import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteStateMachineInputSchema, DeleteStateMachineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDeleteStateMachineRouter = t.router({
  postXAmzTargetAWSStepFunctionsDeleteStateMachine: t.procedure
    .input(DeleteStateMachineInputSchema)
    .output(DeleteStateMachineOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
