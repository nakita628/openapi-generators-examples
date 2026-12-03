import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen511Schema } from '../components'

const t = initTRPC.create()

export const ActionAttachLoadBalancerTargetGroupsRouter = t.router({
  getActionAttachLoadBalancerTargetGroups: t.procedure
    .input(
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        TargetGroupARNs: type(XmlStringMaxLen511Schema).array(),
        Action: "'AttachLoadBalancerTargetGroups'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachLoadBalancerTargetGroups: t.procedure
    .input(type({ Action: "'AttachLoadBalancerTargetGroups'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
