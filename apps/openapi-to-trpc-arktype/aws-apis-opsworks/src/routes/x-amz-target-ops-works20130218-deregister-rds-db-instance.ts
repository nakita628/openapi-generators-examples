import { initTRPC, TRPCError } from '@trpc/server'
import { DeregisterRdsDbInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeregisterRdsDbInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218DeregisterRdsDbInstance: t.procedure
    .input(DeregisterRdsDbInstanceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
