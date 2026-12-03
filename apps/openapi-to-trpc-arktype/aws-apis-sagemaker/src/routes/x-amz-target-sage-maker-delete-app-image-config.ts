import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAppImageConfigRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteAppImageConfigRouter = t.router({
  postXAmzTargetSageMakerDeleteAppImageConfig: t.procedure
    .input(DeleteAppImageConfigRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
