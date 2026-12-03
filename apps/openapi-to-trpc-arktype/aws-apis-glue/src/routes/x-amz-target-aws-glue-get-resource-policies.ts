import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetResourcePoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetResourcePoliciesRouter = t.router({
  postXAmzTargetAWSGlueGetResourcePolicies: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(GetResourcePoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
