import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListStateMachineVersionsInputSchema,
  ListStateMachineVersionsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsListStateMachineVersionsRouter = t.router({
  postXAmzTargetAWSStepFunctionsListStateMachineVersions: t.procedure
    .input(ListStateMachineVersionsInputSchema)
    .output(ListStateMachineVersionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
