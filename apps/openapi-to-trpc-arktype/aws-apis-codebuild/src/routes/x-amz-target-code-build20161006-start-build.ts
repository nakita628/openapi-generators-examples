import { initTRPC, TRPCError } from '@trpc/server'
import { StartBuildInputSchema, StartBuildOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006StartBuildRouter = t.router({
  postXAmzTargetCodeBuild20161006StartBuild: t.procedure
    .input(StartBuildInputSchema)
    .output(StartBuildOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
