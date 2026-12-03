import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLunaClientRequestSchema, DeleteLunaClientResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceDeleteLunaClientRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceDeleteLunaClient: t.procedure
    .input(DeleteLunaClientRequestSchema)
    .output(DeleteLunaClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
