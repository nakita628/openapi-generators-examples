import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteImageRequestSchema, DeleteImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteImageRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteImage: t.procedure
    .input(DeleteImageRequestSchema)
    .output(DeleteImageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
