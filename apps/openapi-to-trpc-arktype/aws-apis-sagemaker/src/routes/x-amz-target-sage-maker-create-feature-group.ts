import { initTRPC, TRPCError } from '@trpc/server'
import { CreateFeatureGroupRequestSchema, CreateFeatureGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateFeatureGroupRouter = t.router({
  postXAmzTargetSageMakerCreateFeatureGroup: t.procedure
    .input(CreateFeatureGroupRequestSchema)
    .output(CreateFeatureGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
