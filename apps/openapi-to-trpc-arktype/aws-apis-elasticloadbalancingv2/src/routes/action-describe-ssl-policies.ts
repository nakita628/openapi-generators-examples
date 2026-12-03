import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SslPolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSSLPoliciesRouter = t.router({
  getActionDescribeSSLPolicies: t.procedure
    .input(
      type({
        'Names?': type(SslPolicyNameSchema).array(),
        'Marker?': 'string',
        'PageSize?': 'number.integer >= 1 & number.integer <= 400',
        'LoadBalancerType?': "'application' | 'network' | 'gateway'",
        Action: "'DescribeSSLPolicies'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSSLPolicies: t.procedure
    .input(type({ Action: "'DescribeSSLPolicies'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
