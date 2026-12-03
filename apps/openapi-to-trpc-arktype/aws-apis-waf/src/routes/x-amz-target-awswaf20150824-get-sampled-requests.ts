import { initTRPC, TRPCError } from '@trpc/server'
import { GetSampledRequestsRequestSchema, GetSampledRequestsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetSampledRequestsRouter = t.router({
  postXAmzTargetAWSWAF20150824GetSampledRequests: t.procedure
    .input(GetSampledRequestsRequestSchema)
    .output(GetSampledRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
