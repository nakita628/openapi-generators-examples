import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetDevEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDevEndpointsRouter = t.router({
  postXAmzTargetAWSGlueGetDevEndpoints: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(GetDevEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
