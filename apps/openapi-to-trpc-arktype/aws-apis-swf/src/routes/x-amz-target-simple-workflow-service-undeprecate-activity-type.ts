import { initTRPC, TRPCError } from '@trpc/server'
import { UndeprecateActivityTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceUndeprecateActivityType: t.procedure
    .input(UndeprecateActivityTypeInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
