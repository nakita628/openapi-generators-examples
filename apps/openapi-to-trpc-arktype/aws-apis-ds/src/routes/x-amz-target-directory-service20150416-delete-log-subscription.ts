import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteLogSubscriptionRequestSchema,
  DeleteLogSubscriptionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeleteLogSubscriptionRouter = t.router({
  postXAmzTargetDirectoryService20150416DeleteLogSubscription: t.procedure
    .input(DeleteLogSubscriptionRequestSchema)
    .output(DeleteLogSubscriptionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
