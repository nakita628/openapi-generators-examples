import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFeatureGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteFeatureGroupRouter = t.router({
  postXAmzTargetSageMakerDeleteFeatureGroup: t.procedure
    .input(DeleteFeatureGroupRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
