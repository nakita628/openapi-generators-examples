import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateModelCardRequestSchema, UpdateModelCardResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateModelCardRouter = t.router({
  postXAmzTargetSageMakerUpdateModelCard: t.procedure
    .input(UpdateModelCardRequestSchema)
    .output(UpdateModelCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
