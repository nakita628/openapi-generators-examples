import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateContextRequestSchema, UpdateContextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateContextRouter = t.router({
  postXAmzTargetSageMakerUpdateContext: t.procedure
    .input(UpdateContextRequestSchema)
    .output(UpdateContextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
