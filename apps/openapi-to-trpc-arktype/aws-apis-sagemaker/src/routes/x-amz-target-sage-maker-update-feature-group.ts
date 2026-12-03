import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateFeatureGroupRequestSchema, UpdateFeatureGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateFeatureGroupRouter = t.router({
  postXAmzTargetSageMakerUpdateFeatureGroup: t.procedure
    .input(UpdateFeatureGroupRequestSchema)
    .output(UpdateFeatureGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
