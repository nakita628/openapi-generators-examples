import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteActivityInputSchema, DeleteActivityOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDeleteActivityRouter = t.router({
  postXAmzTargetAWSStepFunctionsDeleteActivity: t.procedure
    .input(DeleteActivityInputSchema)
    .output(DeleteActivityOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
