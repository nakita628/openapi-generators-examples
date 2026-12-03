import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteImageRequestSchema, DeleteImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteImageRouter = t.router({
  postXAmzTargetSageMakerDeleteImage: t.procedure
    .input(DeleteImageRequestSchema)
    .output(DeleteImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
