import { initTRPC, TRPCError } from '@trpc/server'
import { ListApiDestinationsRequestSchema, ListApiDestinationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListApiDestinationsRouter = t.router({
  postXAmzTargetAWSEventsListApiDestinations: t.procedure
    .input(ListApiDestinationsRequestSchema)
    .output(ListApiDestinationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
