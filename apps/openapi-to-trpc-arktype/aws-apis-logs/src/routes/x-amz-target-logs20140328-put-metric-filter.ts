import { initTRPC, TRPCError } from '@trpc/server'
import { PutMetricFilterRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutMetricFilterRouter = t.router({
  postXAmzTargetLogs20140328PutMetricFilter: t.procedure
    .input(PutMetricFilterRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
