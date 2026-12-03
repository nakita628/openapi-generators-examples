import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TargetGroupArnSchema, TargetGroupNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTargetGroupsRouter = t.router({
  getActionDescribeTargetGroups: t.procedure
    .input(
      type({
        'LoadBalancerArn?': 'string',
        'TargetGroupArns?': type(TargetGroupArnSchema).array(),
        'Names?': type(TargetGroupNameSchema).array(),
        'Marker?': 'string',
        'PageSize?': 'number.integer >= 1 & number.integer <= 400',
        Action: "'DescribeTargetGroups'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTargetGroups: t.procedure
    .input(type({ 'Marker?': 'string', Action: "'DescribeTargetGroups'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
