import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePartnerEventSourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeletePartnerEventSourceRouter = t.router({
  postXAmzTargetAWSEventsDeletePartnerEventSource: t.procedure
    .input(DeletePartnerEventSourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
