import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteHubContentRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteHubContentRouter = t.router({
  postXAmzTargetSageMakerDeleteHubContent: t.procedure
    .input(DeleteHubContentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
