import { initTRPC, TRPCError } from '@trpc/server'
import { UndeprecateDomainInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceUndeprecateDomainRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceUndeprecateDomain: t.procedure
    .input(UndeprecateDomainInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
