import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListSecurityPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListSecurityPoliciesRouter = t.router({
  postXAmzTargetTransferServiceListSecurityPolicies: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListSecurityPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
