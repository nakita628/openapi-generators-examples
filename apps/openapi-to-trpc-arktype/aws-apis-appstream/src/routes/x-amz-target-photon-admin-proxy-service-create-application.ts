import { initTRPC, TRPCError } from '@trpc/server'
import { CreateApplicationRequestSchema, CreateApplicationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateApplicationRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateApplication: t.procedure
    .input(CreateApplicationRequestSchema)
    .output(CreateApplicationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
