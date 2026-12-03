import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateBuildInputSchema, UpdateBuildOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateBuildRouter = t.router({
  postXAmzTargetGameLiftUpdateBuild: t.procedure
    .input(UpdateBuildInputSchema)
    .output(UpdateBuildOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
