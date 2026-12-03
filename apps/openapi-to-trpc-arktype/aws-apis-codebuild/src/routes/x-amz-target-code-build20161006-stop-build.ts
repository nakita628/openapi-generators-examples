import { initTRPC, TRPCError } from '@trpc/server'
import { StopBuildInputSchema, StopBuildOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006StopBuildRouter = t.router({
  postXAmzTargetCodeBuild20161006StopBuild: t.procedure
    .input(StopBuildInputSchema)
    .output(StopBuildOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
