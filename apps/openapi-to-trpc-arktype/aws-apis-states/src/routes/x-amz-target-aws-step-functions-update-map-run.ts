import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateMapRunInputSchema, UpdateMapRunOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsUpdateMapRunRouter = t.router({
  postXAmzTargetAWSStepFunctionsUpdateMapRun: t.procedure
    .input(UpdateMapRunInputSchema)
    .output(UpdateMapRunOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
