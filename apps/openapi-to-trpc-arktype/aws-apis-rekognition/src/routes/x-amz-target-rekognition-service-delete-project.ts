import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteProjectRequestSchema, DeleteProjectResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteProjectRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteProject: t.procedure
    .input(DeleteProjectRequestSchema)
    .output(DeleteProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
