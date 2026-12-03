import { initTRPC, TRPCError } from '@trpc/server'
import { GetSampledRequestsRequestSchema, GetSampledRequestsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetSampledRequestsRouter = t.router({
  postXAmzTargetAWSWAF20190729GetSampledRequests: t.procedure
    .input(GetSampledRequestsRequestSchema)
    .output(GetSampledRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
