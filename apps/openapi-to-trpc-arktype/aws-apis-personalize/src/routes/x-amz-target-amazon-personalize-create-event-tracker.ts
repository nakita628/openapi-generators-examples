import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEventTrackerRequestSchema, CreateEventTrackerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateEventTrackerRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateEventTracker: t.procedure
    .input(CreateEventTrackerRequestSchema)
    .output(CreateEventTrackerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
