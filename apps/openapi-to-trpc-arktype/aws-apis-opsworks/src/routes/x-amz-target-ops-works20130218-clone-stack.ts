import { initTRPC, TRPCError } from '@trpc/server'
import { CloneStackRequestSchema, CloneStackResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218CloneStackRouter = t.router({
  postXAmzTargetOpsWorks20130218CloneStack: t.procedure
    .input(CloneStackRequestSchema)
    .output(CloneStackResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
