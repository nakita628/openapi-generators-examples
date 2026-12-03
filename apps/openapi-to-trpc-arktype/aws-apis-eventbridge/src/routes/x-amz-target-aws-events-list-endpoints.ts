import { initTRPC, TRPCError } from '@trpc/server'
import { ListEndpointsRequestSchema, ListEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListEndpointsRouter = t.router({
  postXAmzTargetAWSEventsListEndpoints: t.procedure
    .input(ListEndpointsRequestSchema)
    .output(ListEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
