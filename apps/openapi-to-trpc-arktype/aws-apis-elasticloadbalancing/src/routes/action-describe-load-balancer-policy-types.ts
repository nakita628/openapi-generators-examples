import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicyTypeNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLoadBalancerPolicyTypesRouter = t.router({
  getActionDescribeLoadBalancerPolicyTypes: t.procedure
    .input(
      type({
        'PolicyTypeNames?': type(PolicyTypeNameSchema).array(),
        Action: "'DescribeLoadBalancerPolicyTypes'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancerPolicyTypes: t.procedure
    .input(type({ Action: "'DescribeLoadBalancerPolicyTypes'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
