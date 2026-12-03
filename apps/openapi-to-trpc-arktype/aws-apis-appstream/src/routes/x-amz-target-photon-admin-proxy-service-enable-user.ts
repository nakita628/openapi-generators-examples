import { initTRPC, TRPCError } from '@trpc/server'
import { EnableUserRequestSchema, EnableUserResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceEnableUserRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceEnableUser: t.procedure
    .input(EnableUserRequestSchema)
    .output(EnableUserResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
