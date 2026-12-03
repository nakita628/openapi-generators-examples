import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateInstance: t.procedure
    .input(UpdateInstanceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
