import { initTRPC, TRPCError } from '@trpc/server'
import { GetSampledRequestsRequestSchema, GetSampledRequestsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetSampledRequestsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetSampledRequests: t.procedure
    .input(GetSampledRequestsRequestSchema)
    .output(GetSampledRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
