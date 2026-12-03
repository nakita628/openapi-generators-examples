import { initTRPC, TRPCError } from '@trpc/server'
import { RetryBuildInputSchema, RetryBuildOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006RetryBuildRouter = t.router({
  postXAmzTargetCodeBuild20161006RetryBuild: t.procedure
    .input(RetryBuildInputSchema)
    .output(RetryBuildOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
