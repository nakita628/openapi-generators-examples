import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateImageRequestSchema, UpdateImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateImageRouter = t.router({
  postXAmzTargetSageMakerUpdateImage: t.procedure
    .input(UpdateImageRequestSchema)
    .output(UpdateImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
