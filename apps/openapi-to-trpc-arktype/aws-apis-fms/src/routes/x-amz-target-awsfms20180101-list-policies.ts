import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListPoliciesRouter = t.router({
  postXAmzTargetAWSFMS20180101ListPolicies: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
