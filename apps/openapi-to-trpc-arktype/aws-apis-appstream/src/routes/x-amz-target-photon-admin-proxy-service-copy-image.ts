import { initTRPC, TRPCError } from '@trpc/server'
import { CopyImageRequestSchema, CopyImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCopyImageRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCopyImage: t.procedure
    .input(CopyImageRequestSchema)
    .output(CopyImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
