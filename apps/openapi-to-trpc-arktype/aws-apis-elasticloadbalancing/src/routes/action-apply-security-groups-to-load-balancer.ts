import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionApplySecurityGroupsToLoadBalancerRouter = t.router({
  getActionApplySecurityGroupsToLoadBalancer: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        SecurityGroups: type(SecurityGroupIdSchema).array(),
        Action: "'ApplySecurityGroupsToLoadBalancer'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplySecurityGroupsToLoadBalancer: t.procedure
    .input(type({ Action: "'ApplySecurityGroupsToLoadBalancer'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
