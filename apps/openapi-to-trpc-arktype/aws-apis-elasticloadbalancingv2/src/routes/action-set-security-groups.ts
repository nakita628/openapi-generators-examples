import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionSetSecurityGroupsRouter = t.router({
  getActionSetSecurityGroups: t.procedure
    .input(
      type({
        LoadBalancerArn: 'string',
        SecurityGroups: type(SecurityGroupIdSchema).array(),
        Action: "'SetSecurityGroups'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSecurityGroups: t.procedure
    .input(type({ Action: "'SetSecurityGroups'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
