import { initTRPC, TRPCError } from '@trpc/server'
import { UnassignInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UnassignInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218UnassignInstance: t.procedure
    .input(UnassignInstanceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
