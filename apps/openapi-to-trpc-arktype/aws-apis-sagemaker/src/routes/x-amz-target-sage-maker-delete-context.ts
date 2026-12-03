import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteContextRequestSchema, DeleteContextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteContextRouter = t.router({
  postXAmzTargetSageMakerDeleteContext: t.procedure
    .input(DeleteContextRequestSchema)
    .output(DeleteContextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
