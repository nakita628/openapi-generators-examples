import { initTRPC, TRPCError } from '@trpc/server'
import { CreateModelCardRequestSchema, CreateModelCardResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelCardRouter = t.router({
  postXAmzTargetSageMakerCreateModelCard: t.procedure
    .input(CreateModelCardRequestSchema)
    .output(CreateModelCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
