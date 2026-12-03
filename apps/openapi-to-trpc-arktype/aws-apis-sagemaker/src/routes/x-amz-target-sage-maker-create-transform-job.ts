import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTransformJobRequestSchema, CreateTransformJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateTransformJobRouter = t.router({
  postXAmzTargetSageMakerCreateTransformJob: t.procedure
    .input(CreateTransformJobRequestSchema)
    .output(CreateTransformJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
