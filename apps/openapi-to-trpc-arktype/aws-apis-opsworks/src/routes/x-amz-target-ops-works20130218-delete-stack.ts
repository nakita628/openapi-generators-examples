import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteStackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeleteStackRouter = t.router({
  postXAmzTargetOpsWorks20130218DeleteStack: t.procedure
    .input(DeleteStackRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
