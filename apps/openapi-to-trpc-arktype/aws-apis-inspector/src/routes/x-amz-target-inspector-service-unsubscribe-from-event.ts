import { initTRPC, TRPCError } from '@trpc/server'
import { UnsubscribeFromEventRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceUnsubscribeFromEventRouter = t.router({
  postXAmzTargetInspectorServiceUnsubscribeFromEvent: t.procedure
    .input(UnsubscribeFromEventRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
