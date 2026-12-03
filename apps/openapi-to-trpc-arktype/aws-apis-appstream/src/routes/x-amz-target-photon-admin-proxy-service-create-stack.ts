import { initTRPC, TRPCError } from '@trpc/server'
import { CreateStackRequestSchema, CreateStackResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateStackRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateStack: t.procedure
    .input(CreateStackRequestSchema)
    .output(CreateStackResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
