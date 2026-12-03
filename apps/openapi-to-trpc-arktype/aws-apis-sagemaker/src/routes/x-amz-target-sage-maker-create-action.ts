import { initTRPC, TRPCError } from '@trpc/server'
import { CreateActionRequestSchema, CreateActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateActionRouter = t.router({
  postXAmzTargetSageMakerCreateAction: t.procedure
    .input(CreateActionRequestSchema)
    .output(CreateActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
