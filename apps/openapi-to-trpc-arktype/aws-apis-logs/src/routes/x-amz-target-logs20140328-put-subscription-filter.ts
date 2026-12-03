import { initTRPC, TRPCError } from '@trpc/server'
import { PutSubscriptionFilterRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutSubscriptionFilterRouter = t.router({
  postXAmzTargetLogs20140328PutSubscriptionFilter: t.procedure
    .input(PutSubscriptionFilterRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
