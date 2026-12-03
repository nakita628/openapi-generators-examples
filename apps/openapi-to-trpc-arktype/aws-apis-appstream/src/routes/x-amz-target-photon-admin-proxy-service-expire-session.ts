import { initTRPC, TRPCError } from '@trpc/server'
import { ExpireSessionRequestSchema, ExpireSessionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceExpireSessionRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceExpireSession: t.procedure
    .input(ExpireSessionRequestSchema)
    .output(ExpireSessionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
