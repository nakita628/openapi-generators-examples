import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCustomActionTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709DeleteCustomActionTypeRouter = t.router({
  postXAmzTargetCodePipeline20150709DeleteCustomActionType: t.procedure
    .input(DeleteCustomActionTypeInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
